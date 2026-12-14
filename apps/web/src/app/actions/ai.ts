'use server';

import { GoogleGenAI } from '@google/genai';
import { prisma } from '@life-track/db';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { getAffiliateLink } from '@/lib/affiliates';
import { extractJsonFromResponse } from '@/lib/ai-parser';
import { getLocalFallbackCategory } from '@/lib/categorizer';
import { generateLocalAudit, FallbackInsight } from '@/lib/audit-fallback';
import { AI_MESSAGES, LANG_NAMES, normalizeLang } from '@/lib/ai-messages';

const AUDIT_COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes entre 2 audits
const CATEGORIZE_COOLDOWN_MS = 60 * 1000; // 1 minute par instance serveur
const MAX_AUDIT_EXPENSES = 100;
const MAX_CATEGORIZE_TITLES = 30;
const MAX_TITLE_LENGTH = 100;

const lastCategorizeByUser = new Map<string, number>();

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) throw new Error('Clé API Gemini non configurée.');
  return new GoogleGenAI({ apiKey });
}

async function requirePremiumUser(userId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { isPremium: true },
  });
  return Boolean(user?.isPremium);
}

function buildLocalCategories(titles: string[]): Record<string, string> {
  const fallback: Record<string, string> = {};
  for (const title of titles) {
    fallback[title] = getLocalFallbackCategory(title);
  }
  return fallback;
}

async function callGeminiWithRetry<T>(
  fn: () => Promise<T>,
  retries = 1,
  delayMs = 800,
): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const err = String(error);
    const retryable =
      err.includes('503') ||
      err.includes('UNAVAILABLE') ||
      err.includes('high demand') ||
      err.includes('RESOURCE_EXHAUSTED') ||
      err.includes('429');

    if (retries > 0 && retryable) {
      await new Promise((res) => setTimeout(res, delayMs));
      return callGeminiWithRetry(fn, retries - 1, delayMs * 1.5);
    }
    throw error;
  }
}

export async function runSmartAudit(language: string = 'fr') {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  const userId = session.user.id;
  const safeLang = normalizeLang(language);

  if (!(await requirePremiumUser(userId))) {
    return { success: false, message: AI_MESSAGES.proOnly[safeLang] };
  }

  // Cooldown 10 min stocké en base (résiste aux redémarrages serverless Vercel)
  const lastInsight = await prisma.insight.findFirst({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    select: { createdAt: true },
  });

  if (lastInsight) {
    const elapsed = Date.now() - new Date(lastInsight.createdAt).getTime();
    if (elapsed < AUDIT_COOLDOWN_MS) {
      const remainingMin = Math.max(
        1,
        Math.ceil((AUDIT_COOLDOWN_MS - elapsed) / 60_000),
      );
      return {
        success: false,
        message: AI_MESSAGES.cooldown[safeLang](remainingMin),
      };
    }
  }

  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const expenses = await prisma.expense.findMany({
    where: { userId, date: { gte: ninetyDaysAgo } },
    orderBy: { date: 'desc' },
    take: MAX_AUDIT_EXPENSES,
  });

  if (expenses.length < 3) {
    return { success: false, message: AI_MESSAGES.notEnoughData[safeLang] };
  }

  const compactExpenses = expenses.map((e) => ({
    title: e.title.slice(0, MAX_TITLE_LENGTH),
    amount: e.amount,
    category: e.category,
    isSubscription: e.isSubscription,
    date: new Date(e.date).toISOString().split('T')[0],
  }));

  let insights: FallbackInsight[] | null = null;

  // 1. Tentative IA
  try {
    const prompt = `Analyze these expenses: ${JSON.stringify(compactExpenses)}. 
Identify saving opportunities and anomalies.
IMPORTANT: Write all titles and descriptions in ${LANG_NAMES[safeLang]}.

Generate a JSON array of up to 5 objects:
[{ 
  "type": "SAVING" | "INFO", 
  "title": string, 
  "description": string, 
  "potentialSaving": number,
  "category": "ENERGY" | "TELECOM" | "INSURANCE" | "BANK" | "OTHER"
}]

Reply only with valid JSON.`;

    const ai = getGeminiClient();
    const response = await callGeminiWithRetry(() =>
      ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      }),
    );

    const parsed = extractJsonFromResponse(response.text || '');
    if (parsed && Array.isArray(parsed) && parsed.length > 0) {
      insights = parsed;
    }
  } catch {
    console.warn('Gemini indisponible : bascule sur l’algorithme local.');
  }

  // 2. Filet de secours local garanti
  if (!insights || insights.length === 0) {
    insights = generateLocalAudit(expenses, safeLang);
  }

  // 3. Enregistrement en base de données
  await prisma.insight.deleteMany({ where: { userId } });

  await Promise.all(
    insights.map((insight) => {
      const linkSource =
        insight.category || `${insight.title} ${insight.description}`;
      const link =
        insight.type === 'SAVING' ? getAffiliateLink(linkSource) : null;

      return prisma.insight.create({
        data: {
          userId,
          type: insight.type || 'INFO',
          title: insight.title || 'Conseil financier',
          description: insight.description || '',
          potentialSaving:
            typeof insight.potentialSaving === 'number'
              ? insight.potentialSaving
              : null,
          affiliateUrl: link,
        },
      });
    }),
  );

  revalidatePath('/dashboard');
  return { success: true, message: 'audit_success' };
}

export async function categorizeTransactions(titles: string[]) {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  if (!Array.isArray(titles) || titles.length === 0) return {};

  const validTitles = titles.filter((t): t is string => typeof t === 'string');
  if (validTitles.length === 0) return {};

  if (!(await requirePremiumUser(session.user.id))) {
    return {};
  }

  const now = Date.now();
  const lastCall = lastCategorizeByUser.get(session.user.id) || 0;
  if (now - lastCall < CATEGORIZE_COOLDOWN_MS) {
    return buildLocalCategories(validTitles);
  }
  lastCategorizeByUser.set(session.user.id, now);

  const uniqueBatch = Array.from(
    new Set(validTitles.map((t) => t.slice(0, MAX_TITLE_LENGTH))),
  ).slice(0, MAX_CATEGORIZE_TITLES);

  try {
    const ai = getGeminiClient();
    const prompt = `Classifie rigoureusement ces libellés bancaires : ${JSON.stringify(
      uniqueBatch,
    )}.
Catégories autorisées exclusivement : LOGEMENT, ENERGIE, ALIMENTATION, TRANSPORT, ABONNEMENTS, LOISIRS, SANTE, AUTRE.
Réponds STRICTEMENT en JSON : {"Libellé exact": "CATEGORIE"}`;

    const response = await callGeminiWithRetry(() =>
      ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      }),
    );

    const parsed = extractJsonFromResponse(response.text || '') || {};
    const result: Record<string, string> = {};
    for (const title of validTitles) {
      const key = title.slice(0, MAX_TITLE_LENGTH);
      result[title] = parsed[key] || getLocalFallbackCategory(title);
    }
    return result;
  } catch {
    console.warn('Bascule sur le moteur de classification local.');
    return buildLocalCategories(validTitles);
  }
}
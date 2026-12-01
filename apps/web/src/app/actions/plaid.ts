'use server';

import { auth } from '@/auth';
import { plaidClient } from '@/lib/plaid';
import { prisma } from '@life-track/db';
import { Products, CountryCode, LinkTokenCreateRequest } from 'plaid';
import { categorizeTransactions } from './ai';
import { getLocalFallbackCategory } from '@/lib/categorizer';
import { mapPlaidToCategory } from '@/lib/plaid-mapper';
import { revalidatePath } from 'next/cache';

const VALID_CATEGORIES = [
  'LOGEMENT',
  'ENERGIE',
  'ALIMENTATION',
  'TRANSPORT',
  'ABONNEMENTS',
  'LOISIRS',
  'SANTE',
  'AUTRE',
];

export async function createLinkToken(lang: string = 'fr') {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  });

  if (!user?.isPremium) {
    return { error: 'Fonctionnalité réservée aux membres Pro.' };
  }

  const plaidLanguageMap: Record<string, string> = {
    fr: 'fr',
    en: 'en',
    es: 'es',
    de: 'de',
  };

  const configs: LinkTokenCreateRequest = {
    user: { client_user_id: session.user.id },
    client_name: 'Life-Track',
    products: [Products.Transactions],
    country_codes: [
      CountryCode.Fr,
      CountryCode.Es,
      CountryCode.Pt,
      CountryCode.De,
      CountryCode.Gb,
    ],
    language: plaidLanguageMap[lang] || 'en',
  };

  try {
    const createTokenResponse = await plaidClient.linkTokenCreate(configs);
    return { linkToken: createTokenResponse.data.link_token };
  } catch (error) {
    console.error('Erreur Plaid Link Token:', error);
    return { error: 'Impossible de générer le jeton de connexion.' };
  }
}

export async function exchangePublicToken(
  publicToken: string,
  institutionName: string,
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  });

  if (!user?.isPremium) {
    return { error: 'Fonctionnalité réservée aux membres Pro.' };
  }

  try {
    const response = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    await prisma.bankConnection.create({
      data: {
        userId: session.user.id,
        accessToken: response.data.access_token,
        itemId: response.data.item_id,
        institutionName,
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Erreur échange Plaid:', error);
    return { error: 'Échec de la liaison bancaire.' };
  }
}

export async function syncTransactions() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isPremium: true },
  });

  if (!user?.isPremium) {
    return { error: 'Fonctionnalité réservée aux membres Pro.' };
  }

  const connection = await prisma.bankConnection.findFirst({
    where: { userId: session.user.id },
  });

  if (!connection) throw new Error('Aucune banque connectée');

  const now = new Date();
  const start = new Date();
  start.setDate(now.getDate() - 30);

  try {
    const response = await plaidClient.transactionsGet({
      access_token: connection.accessToken,
      start_date: start.toISOString().split('T')[0],
      end_date: now.toISOString().split('T')[0],
    });

    const transactions = response.data.transactions;
    const transactionsToCreate: typeof transactions = [];

    for (const trx of transactions) {
      const plaidIds = trx.pending_transaction_id
        ? [trx.transaction_id, trx.pending_transaction_id]
        : [trx.transaction_id];

      // 1. Déjà importée via ID Plaid (ou transition "en attente" -> "débitée")
      const alreadyImported = await prisma.expense.findFirst({
        where: {
          userId: session.user.id,
          plaidTransactionId: { in: plaidIds },
        },
      });

      if (alreadyImported) {
        if (alreadyImported.plaidTransactionId !== trx.transaction_id) {
          await prisma.expense.update({
            where: { id: alreadyImported.id },
            data: { plaidTransactionId: trx.transaction_id },
          });
        }
        continue;
      }

      // 2. Fusion silencieuse avec une saisie manuelle (même montant ± 3 jours)
      const trxAmount = Math.abs(trx.amount);
      const trxDate = new Date(trx.date);
      const minDate = new Date(trxDate);
      minDate.setUTCDate(minDate.getUTCDate() - 3);
      const maxDate = new Date(trxDate);
      maxDate.setUTCDate(maxDate.getUTCDate() + 3);

      const manualMatch = await prisma.expense.findFirst({
        where: {
          userId: session.user.id,
          plaidTransactionId: null,
          amount: { gte: trxAmount - 0.005, lte: trxAmount + 0.005 },
          date: { gte: minDate, lte: maxDate },
        },
        orderBy: { date: 'desc' },
      });

      if (manualMatch) {
        await prisma.expense.update({
          where: { id: manualMatch.id },
          data: { plaidTransactionId: trx.transaction_id },
        });
        continue;
      }

      transactionsToCreate.push(trx);
    }

    const ambiguousTitles: string[] = [];
    for (const trx of transactionsToCreate) {
      const displayName = trx.merchant_name || trx.name;
      if (!mapPlaidToCategory(trx) && getLocalFallbackCategory(displayName) === 'AUTRE') {
        ambiguousTitles.push(displayName);
      }
    }

    const aiCategoriesMap =
      ambiguousTitles.length > 0
        ? await categorizeTransactions(ambiguousTitles)
        : {};

    for (const trx of transactionsToCreate) {
      const displayName = trx.merchant_name || trx.name;
      let finalCategory =
        mapPlaidToCategory(trx) || getLocalFallbackCategory(displayName);

      if (finalCategory === 'AUTRE' && aiCategoriesMap[displayName]) {
        finalCategory = aiCategoriesMap[displayName];
      }

      finalCategory = (finalCategory || 'AUTRE').toUpperCase();
      if (!VALID_CATEGORIES.includes(finalCategory)) {
        finalCategory = 'AUTRE';
      }

      await prisma.expense.create({
        data: {
          userId: session.user.id,
          title: displayName,
          amount: Math.abs(trx.amount),
          category: finalCategory as any,
          plaidTransactionId: trx.transaction_id,
          date: new Date(trx.date),
        },
      });
    }

    revalidatePath('/dashboard');
    return { success: true, count: transactions.length };
  } catch (error) {
    console.error('Erreur Sync Plaid:', error);
    return { error: 'Échec de la récupération des transactions.' };
  }
}

export async function disconnectBank() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Non autorisé');

  try {
    await prisma.bankConnection.deleteMany({
      where: { userId: session.user.id },
    });
    revalidatePath('/dashboard');
    return { success: true };
  } catch (error) {
    console.error('Erreur déconnexion banque:', error);
    return { error: 'Échec de la déconnexion.' };
  }
}
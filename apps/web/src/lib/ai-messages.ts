export type SupportedLang = 'fr' | 'en' | 'de' | 'es' | 'pt';

export const LANG_NAMES: Record<SupportedLang, string> = {
  fr: 'Français',
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
};

export function normalizeLang(lang: string): SupportedLang {
  return lang in LANG_NAMES ? (lang as SupportedLang) : 'fr';
}

export const AI_MESSAGES = {
  proOnly: {
    fr: 'Fonctionnalité réservée aux membres Pro.',
    en: 'Feature reserved for Pro members.',
    de: 'Diese Funktion ist Pro-Mitgliedern vorbehalten.',
    es: 'Función reservada para miembros Pro.',
    pt: 'Funcionalidade reservada para membros Pro.',
  },
  notEnoughData: {
    fr: 'Pas assez de données (minimum 3 dépenses sur 90 jours requises).',
    en: 'Not enough data (minimum 3 expenses over 90 days required).',
    de: 'Nicht genügend Daten (mindestens 3 Ausgaben in 90 Tagen erforderlich).',
    es: 'Datos insuficientes (mínimo 3 gastos en 90 días requeridos).',
    pt: 'Dados insuficientes (mínimo de 3 despesas em 90 dias necessárias).',
  },
  cooldown: {
    fr: (min: number) =>
      `Veuillez patienter encore ${min} min avant de lancer un nouvel audit IA.`,
    en: (min: number) =>
      `Please wait ${min} more min before running a new AI audit.`,
    de: (min: number) =>
      `Bitte warten Sie noch ${min} Min., bevor Sie ein neues KI-Audit starten.`,
    es: (min: number) =>
      `Espera ${min} min más antes de iniciar una nueva auditoría de IA.`,
    pt: (min: number) =>
      `Aguarde mais ${min} min antes de iniciar uma nova auditoria de IA.`,
  },
} as const;
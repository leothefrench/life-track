export function mapPlaidToCategory(trx: any): string | null {
  const pfc = trx.personal_finance_category?.primary?.toUpperCase() || '';
  const legacyCat = (trx.category || []).join(' ').toUpperCase();
  const fullPlaid = `${pfc} ${legacyCat}`;

  if (
    fullPlaid.includes('FOOD') ||
    fullPlaid.includes('DRINK') ||
    fullPlaid.includes('RESTAURANT') ||
    fullPlaid.includes('GROCERIES') ||
    fullPlaid.includes('SUPERMARKET') ||
    fullPlaid.includes('FAST_FOOD')
  ) {
    return 'ALIMENTATION';
  }

  if (
    fullPlaid.includes('TRANSPORT') ||
    fullPlaid.includes('TRAVEL') ||
    fullPlaid.includes('GAS') ||
    fullPlaid.includes('TAXI') ||
    fullPlaid.includes('AIRLINES') ||
    fullPlaid.includes('TOLLS') ||
    fullPlaid.includes('PARKING')
  ) {
    return 'TRANSPORT';
  }

  if (
    fullPlaid.includes('UTILITIES') ||
    fullPlaid.includes('ELECTRIC') ||
    fullPlaid.includes('GAS_POWER') ||
    fullPlaid.includes('WATER')
  ) {
    return 'ENERGIE';
  }

  if (
    fullPlaid.includes('RENT') ||
    fullPlaid.includes('MORTGAGE') ||
    fullPlaid.includes('HOUSING') ||
    fullPlaid.includes('REAL_ESTATE')
  ) {
    return 'LOGEMENT';
  }

  if (
    fullPlaid.includes('SUBSCRIPTION') ||
    fullPlaid.includes('TELECOM') ||
    fullPlaid.includes('CABLE') ||
    fullPlaid.includes('INTERNET') ||
    fullPlaid.includes('PHONE')
  ) {
    return 'ABONNEMENTS';
  }

  if (
    fullPlaid.includes('MEDICAL') ||
    fullPlaid.includes('HEALTH') ||
    fullPlaid.includes('PHARMACY') ||
    fullPlaid.includes('DENTAL')
  ) {
    return 'SANTE';
  }

  if (
    fullPlaid.includes('ENTERTAINMENT') ||
    fullPlaid.includes('RECREATION') ||
    fullPlaid.includes('SPORT') ||
    fullPlaid.includes('THEATER') ||
    fullPlaid.includes('GAMES')
  ) {
    return 'LOISIRS';
  }

  return null;
}
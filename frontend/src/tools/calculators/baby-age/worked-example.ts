/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Baby age from birthdate to reference date',
  inputs: {
    birthIso: '2025-10-10',
    asOfIso: '2026-12-03',
  },
  outputs: {
    years: 1,
    months: 1,
    days: 23,
    totalMonths: 13,
    totalDays: 419,
    totalWeeks: 59,
    weekRemainderDays: 6,
    statusMessage: 'Your baby is 1 year, 1 month, 23 days old.',
  },
  prose:
    'A baby born on 2025-10-10 is 1 year, 1 month, 23 days old (13 months, 419 days) as of 2026-12-03.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exact age from date of birth to a calculation date',
  inputs: {
    birthIso: '1998-06-15',
    calcIso: '2026-11-27',
    includeEndDate: false,
    resultFormat: 'years-months-days' as const,
  },
  outputs: {
    years: 28,
    months: 5,
    days: 12,
    totalDays: 10392,
    primaryLabel: '28 years, 5 months, 12 days',
    decimalYearsApprox: 28.45232961662457,
  },
  prose:
    'Someone born on June 15, 1998 is 28 years, 5 months, and 12 days old on November 27, 2026 (10,392 days).',
} as const;

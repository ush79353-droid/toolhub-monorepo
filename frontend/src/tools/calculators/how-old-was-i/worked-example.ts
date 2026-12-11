/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exact age on a one-year anniversary',
  inputs: {
    dateOfBirth: '2000-01-15',
    calculateOn: '2001-01-15',
    format: 'ymd' as const,
  },
  outputs: {
    years: 1,
    months: 0,
    days: 0,
    totalMonths: 12,
    totalDays: 366,
    completeWeeks: 52,
    remainingDays: 2,
    format: 'ymd' as const,
    primaryLabel: '1 year / 0 months / 0 days',
    exactAgeLabel: '1 year, 0 months, 0 days',
    birthDateLabel: 'January 15, 2000',
    calculateOnLabel: 'January 15, 2001',
  },
  prose:
    'Born January 15, 2000, on January 15, 2001 you were exactly 1 year / 0 months / 0 days old (366 days).',
} as const;

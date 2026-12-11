/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One pack per day for one year',
  inputs: {
    packsPerDayText: '1',
    cigarettesInPackText: '20',
    timeFrameText: '1',
    timeFrameUnit: 'years' as const,
    rateDriver: 'packs' as const,
  },
  outputs: {
    cigarettesPerDay: 20,
    packsPerDay: 1,
    packSize: 20,
    days: 365,
    totalCigarettes: 7300,
  },
  prose:
    'Smoking 1 pack per day of 20 cigarettes for 1 year (365 days) totals 7,300 cigarettes (20 per day).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Yearly appreciation over three years',
  inputs: {
    startingValue: 10000,
    appreciationRatePercent: 5,
    years: 3,
    months: 0,
    ratePeriod: 'yearly' as const,
    currency: 'USD' as const,
  },
  outputs: {
    periods: 3,
    finalValue: 11576.250000000002,
    formattedFinalValue: '11,576.25',
  },
  prose:
    'A starting value of 10000 appreciating at 5% yearly for 3 years grows to a final value of 11,576.25.',
} as const;

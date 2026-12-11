/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'IRA accumulation at 7% for 35 years',
  inputs: {
    annualContribution: 7500,
    annualReturnDecimal: 0.07,
    years: 35,
  },
  outputs: {
    futureValue: 1036776.5876373698,
  },
  prose:
    'Contributing 7500 at the end of each year for 35 years at a 7% annual return grows to about 1036776.59.',
} as const;

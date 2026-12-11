/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Illustrative $1,000 from CPI 220 to 260 over 10 years',
  inputs: {
    amount: 1000,
    baseCPI: 220,
    targetCPI: 260,
    baseYear: 2010,
    targetYear: 2020,
  },
  outputs: {
    equivalentValue: 1181.818181818182,
    cumulativeInflationPercent: 18.181818181818187,
    averageAnnualInflationPercent: 1.6845724056481437,
    purchasingPowerChangePercent: -15.384615384615385,
    sameYear: false,
  },
  prose:
    'An amount of $1,000 when the CPI rises from 220 to 260 between 2010 and 2020 has an equivalent value of about $1,181.82, cumulative inflation of about 18.18%, and average annual inflation of about 1.68%.',
} as const;

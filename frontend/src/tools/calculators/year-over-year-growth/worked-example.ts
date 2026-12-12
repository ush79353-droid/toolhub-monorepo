/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Year-over-year growth from 100,000 to 120,000',
  inputs: {
    initialYearValue: 100_000,
    finalYearValue: 120_000,
  },
  outputs: {
    yoyGrowthPercent: 20,
    formattedYoyGrowth: '+20',
    cagrPercent: null,
    formattedCagr: null,
  },
  prose:
    'When the initial year value is 100,000 and the final year value is 120,000, year-over-year growth is +20% (+20).',
} as const;
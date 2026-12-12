/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Four quarterly revenues summed to TTM',
  inputs: {
    quarter0: 120_000,
    quarter1: 110_000,
    quarter2: 100_000,
    quarter3: 90_000,
    currency: 'PKR' as const,
  },
  outputs: {
    trailingTwelveMonthValue: 420_000,
    formattedTtm: '420,000.00',
  },
  prose:
    'Trailing twelve-month revenue sums four quarters of 120,000, 110,000, 100,000, and 90,000 PKR to 420,000.00 PKR.',
} as const;
/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10,000 invested grows to 12,100 in 2 years',
  inputs: {
    invested: 10_000,
    returned: 12_100,
    years: 2,
  },
  outputs: {
    gainOrLoss: 2100,
    percentageReturn: 21,
    annualizedReturn: 10,
  },
  prose:
    'Investing 10,000 that returns 12,100 over 2 years yields a gain of 2,100 (21% return, 10% annualized).',
} as const;

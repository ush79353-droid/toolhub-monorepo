/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Profitability index from investment and PV of cash flows',
  inputs: {
    initialInvestment: 100_000,
    pvFutureCashFlow: 120_000,
  },
  outputs: {
    pi: 1.2,
    display: '1.2',
  },
  prose:
    'An initial investment of 100,000 with a present value of future cash flows of 120,000 has a profitability index of 1.2.',
} as const;

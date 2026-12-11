/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NPV of three $4,000 cash flows at 10%',
  inputs: {
    discountRatePercent: 10,
    initialCosts: 10_000,
    cashFlows: [4000, 4000, 4000, 0, 0],
    currency: 'PKR' as const,
  },
  outputs: {
    npv: -52.592036063111664,
    expectedCashFlows: 9947.407963936888,
    npvDisplay: '-52.59',
    expectedCashFlowsDisplay: '9,947.41',
    yearsUsed: 5,
  },
  prose:
    'An initial cost of 10,000 with three annual cash flows of 4,000 at a 10% discount rate has an NPV of -52.59.',
} as const;

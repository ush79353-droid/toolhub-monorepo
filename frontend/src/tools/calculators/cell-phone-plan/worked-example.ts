/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Buy phone outright vs carrier plan over 24 months',
  inputs: {
    contractDuration: 24,
    annualInterestRate: 4,
    phonePrice: 800,
    outrightMonthlyBill: 20,
    carrierMonthlyBill: 50,
    currency: 'USD' as const,
  },
  outputs: {
    outrightTotalCost: 1280,
    carrierTotalPayments: 1200,
    interestEarned: 35.73,
    carrierEffectiveTotalCost: 1164.27,
    monthlyDifference: 30,
    absoluteCostDifference: 115.73,
    recommendedOption: 'carrier',
  },
  prose:
    'An $800 phone financed via a carrier plan at $50/mo for 24 months (vs $20/mo with the phone paid upfront at 4% interest) is cheaper by $115.73 after $35.73 of savings interest.',
} as const;

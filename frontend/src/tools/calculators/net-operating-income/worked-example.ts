/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2,000 ft² rental at $25/ft² with 92% occupancy',
  inputs: {
    area: 2000,
    rentalRatePerArea: 25,
    rentalPeriod: 'annually' as const,
    otherIncome: 5000,
    occupancyRate: 92,
    operatingExpenseAmounts: [8000, 3000, 5000, 4000, 2000] as const,
  },
  outputs: {
    annualRentalIncome: 50000,
    potentialGrossIncome: 55000,
    vacancyRatePercent: 8,
    vacancyLoss: 4000,
    effectiveGrossIncome: 51000,
    operatingExpenses: 22000,
    noi: 29000,
    noiMargin: 56.86274509803921,
    operatingExpenseRatio: 43.13725490196079,
  },
  prose:
    'A 2,000 ft² property at $25/ft² annually plus $5,000 other income and 92% occupancy has $51,000 EGI, $22,000 operating expenses, and NOI of $29,000 (56.86% NOI margin).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Public in-state 4-year, 3 years out',
  inputs: {
    annualCollegeCost: 30990,
    collegeCostIncreaseRate: 5,
    attendanceDuration: 4,
    percentFromSavings: 35,
    currentSavingsBalance: 0,
    investmentReturnRate: 5,
    taxRate: 25,
    yearsUntilCollege: 3,
    currency: 'USD' as const,
  },
  outputs: {
    firstYearFutureCost: 35874.8,
    totalProjectedCollegeCost: 154624.87,
    savingsFundedTarget: 54118.7,
    otherFundingTarget: 100506.17,
    afterTaxInvestmentReturnPercent: 3.75,
    projectedCurrentSavings: 0,
    fundingGap: 54118.7,
    savingsSurplus: 0,
    requiredMonthlySavings: 1423.99,
    requiredAnnualSavings: 17379.68,
    savingsCoveragePercentage: 0,
    annualCostBreakdown: [
      {
        academicYear: 1,
        projectedAnnualCost: 35874.8,
        savingsFundedAmount: 12556.18,
        otherFundingAmount: 23318.62,
      },
      {
        academicYear: 2,
        projectedAnnualCost: 37668.54,
        savingsFundedAmount: 13183.99,
        otherFundingAmount: 24484.55,
      },
      {
        academicYear: 3,
        projectedAnnualCost: 39551.97,
        savingsFundedAmount: 13843.19,
        otherFundingAmount: 25708.78,
      },
      {
        academicYear: 4,
        projectedAnnualCost: 41529.56,
        savingsFundedAmount: 14535.35,
        otherFundingAmount: 26994.21,
      },
    ],
    financialStatus: 'additional-savings-required',
    explanation:
      'Your estimated college expenses are $154,624.87. Based on your selected 35% savings target, you should have approximately $54,118.70 available for college savings. Your current savings are projected to grow to $0.00 by the time college begins. You need approximately $54,118.70 more, equivalent to about $1,423.99 per month.',
    yearsUntilCollege: 3,
    attendanceDuration: 4,
    percentFromSavings: 35,
    currency: 'USD',
  },
  prose:
    'With $30,990 current annual cost rising 5% for 4 years starting in 3 years, total cost is about $154,624.87; funding 35% from savings needs about $1,423.99 per month.',
} as const;

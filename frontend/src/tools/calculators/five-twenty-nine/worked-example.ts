/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero savings leaves a full education-cost gap',
  inputs: {
    currentAge: 18,
    collegeStartAge: 18,
    collegeYears: 1,
    currentAnnualCost: 1000,
    educationInflationPercent: 0,
    annualScholarship: 0,
    currentBalance: 0,
    initialLumpSum: 0,
    monthlyContribution: 0,
    annualReturnPercent: 0,
    annualFeePercent: 0,
    contributionTiming: 'end' as const,
    annualContributionGrowthPercent: 0,
    additionalAnnualContribution: 0,
    targetFundingPercent: 100,
    collegePaymentTiming: 'start' as const,
    annualContributionAlert: null,
    currency: 'USD' as const,
  },
  outputs: {
    yearsUntilCollege: 0,
    balanceAtCollegeStart: 0,
    firstYearCost: 1000,
    totalEducationCost: 1000,
    coveredByPlan: 0,
    fundingGap: 1000,
    surplusBalance: 0,
    percentFunded: 0,
    requiredMonthlyContribution: null,
    requiredContributionImpossible: true,
  },
  prose:
    'With college starting now, a $1,000 one-year cost, and no 529 savings or contributions, the plan covers $0 and leaves a $1,000 funding gap (required monthly contribution impossible).',
} as const;

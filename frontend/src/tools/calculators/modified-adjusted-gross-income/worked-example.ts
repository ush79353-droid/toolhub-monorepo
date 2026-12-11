/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MAGI from AGI plus common add-backs',
  inputs: {
    agi: 80000,
    foreignEarnedIncome: 5000,
    foreignHousingCost: 0,
    nonTaxableSocialBenefits: 0,
    selfEmploymentTaxes: 1500,
    iraContributions: 7000,
    passiveIncomeOrLosses: -2000,
    others: 0,
    employerPaidAdoptionBenefits: 0,
    savingsBondInterest: 0,
    studentLoanInterest: 2500,
    qualifiedTuitionExpenses: 0,
  },
  outputs: {
    magi: 94000,
  },
  prose:
    'With AGI of 80,000 plus foreign earned income 5,000, self-employment taxes 1,500, IRA contributions 7,000, student loan interest 2,500, and passive loss −2,000, the illustrative MAGI is 94,000.',
} as const;

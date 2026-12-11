/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer with wages and IRA deduction',
  inputs: {
    filingStatus: 'single' as const,
    age50OrOver: false,
    age55OrOver: false,
    coveredByWorkplacePlan: false,
    hsaCoverage: 'self-only' as const,
    selfEmployedHealthInsurance: false,
    alimonyReceivedPre2019: false,
    alimonyPaidPre2019: false,
    armedForcesMove: false,
    includeMoreIncome: false,
    includeMoreDeductions: false,
    income: {
      wages: 80000,
      business: 0,
      interestDividends: 0,
      capitalGains: 0,
      retirementDistributions: 0,
      unemployment: 0,
      alimonyReceived: 0,
      taxableSocialSecurity: 0,
      otherIncome: 0,
    },
    adjustments: {
      iraContributions: 7000,
      studentLoanInterest: 0,
      educatorExpenses: 0,
      hsaContributions: 0,
      healthInsurancePremiums: 0,
      earlyWithdrawalPenalty: 0,
      alimonyPaid: 0,
      movingExpenses: 0,
    },
  },
  outputs: {
    grossIncomeUsd: 80000,
    totalAdjustmentsUsd: 7000,
    agiUsd: 73000,
    iraDeductionUsd: 7000,
  },
  prose:
    'A single filer with $80,000 wages and a $7,000 IRA contribution has gross income $80,000, total adjustments $7,000, and AGI $73,000.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-year 403(b) with 6% deferral and 50% match',
  inputs: {
    mode: 'balance' as const,
    scenarioSolve: 'salary' as const,
    currentAge: 40,
    retirementAge: 41,
    balance: 0,
    annualSalary: 60_000,
    salaryGrowthRate: 0,
    contributionKind: 'percent' as const,
    employeePercent: 0.06,
    employeeFixedAnnual: 0,
    contributionIncrease: 0,
    matchKind: 'percent-of-contribution' as const,
    matchRate: 0.5,
    matchUpToPercent: 0.06,
    fixedEmployerPercent: 0,
    annualReturn: 0,
    annualFeeRate: 0,
    frequency: 'yearly' as const,
    targetBalance: null,
    accountType: 'traditional' as const,
    inflationRate: 0,
    vestingPercent: 1,
    timing: 'end' as const,
    rateConvention: 'nominal' as const,
    applyLimits: false,
    electiveDeferralLimit: null,
    catchUpAge: null,
    catchUpAmount: null,
    annualAdditionsLimit: null,
    currency: 'USD',
  },
  outputs: {
    finalBalance: 5400,
    employeeContributions: 3600,
    employerContributions: 1800,
    firstYearEmployeeContribution: 3600,
    firstYearEmployerContribution: 1800,
    investmentGrowth: 0,
    fees: 0,
    years: 1,
  },
  prose:
    'At age 40 with a $60,000 salary, contributing 6% with a 50% employer match up to 6% yields $3,600 employee and $1,800 employer contributions, for a $5,400 balance after one year with 0% return.',
} as const;

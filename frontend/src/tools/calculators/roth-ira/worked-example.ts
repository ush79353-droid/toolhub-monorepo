/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MFJ Roth projection age 32 to 60',
  inputs: {
    currency: 'MXN' as const,
    magi: 195000,
    currentAge: 32,
    retirementAge: 60,
    filingStatus: 'married_joint' as const,
    incomeTaxRatePercent: 24,
    annualReturnPercent: 7,
  },
  outputs: {
    ruleYear: 2026,
    contributionYears: 28,
    maxContribution: 7500,
    eligibleContribution: 7500,
    eligibleAfterTax: 5700,
    phaseOutPercent: 0,
    balanceAtRetirement: 605232.6818307939,
    formattedEligible: 'MX$7,500.00',
    formattedBalance: 'MX$605,232.68',
  },
  prose:
    'Married filing jointly with MAGI 195,000, age 32 to 60, a 7% return, and a 24% tax rate: eligible Roth contribution is MX$7,500.00 per year for 28 years, growing to about MX$605,232.68 by retirement.',
} as const;

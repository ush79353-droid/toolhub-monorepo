/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single card credit utilization',
  inputs: {
    creditLines: [{ id: 'a', moneyUsed: 500, creditLimit: 2000 }],
    targetUtilization: 30,
  },
  outputs: {
    totalCreditUsed: 500,
    totalCreditLimit: 2000,
    overallUtilization: 25,
    remainingAvailableCredit: 1500,
    overLimitAmount: 0,
    creditLineCount: 1,
    targetBalance: 600,
    requiredBalanceReduction: 0,
    additionalCreditLimitNeeded: 0,
    interpretationBand: 'Lower utilization',
    overallUtilizationDisplay: '25.00',
  },
  prose:
    'Using $500 of a $2,000 credit limit gives overall utilization of 25.00%, with $1,500 remaining available.',
} as const;

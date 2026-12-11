/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Capitalized 12-month moratorium on a 10-year loan',
  inputs: {
    currency: 'INR' as const,
    estimationMode: 'loan-term' as const,
    loanAmount: '300000',
    dateOfBalance: '2026-01-01',
    loanTermValue: '10',
    loanTermUnit: 'years' as const,
    monthlyPayment: '',
    annualInterestRate: '8',
    enableCustomCompounding: false,
    compoundingFrequency: 'monthly' as const,
    interestTreatment: 'capitalized' as const,
    repaymentPlan: 'increased-payment-same-term' as const,
    moratoriumStartDate: '2026-01-01',
    moratoriumDurationValue: '12',
    moratoriumDurationUnit: 'months' as const,
  },
  outputs: {
    originalEMI: 3639.83,
    revisedEMI: 4229.78,
    balanceAtMoratoriumStart: 300000,
    balanceAfterMoratorium: 324899.85,
    accruedMoratoriumInterest: 24899.85,
    capitalizedInterest: 24899.85,
    additionalInterestCost: 20036.88,
    originalMaturityDate: '2036-01-01',
    revisedMaturityDate: '2036-01-01',
    originalRemainingPayments: 120,
    revisedRemainingPayments: 108,
    moratoriumMonths: 12,
    formattedOriginalEMI: '₹3,639.83',
    formattedRevisedEMI: '₹4,229.78',
    formattedBalanceAfter: '₹324,899.85',
    formattedAdditionalCost: '₹20,036.88',
  },
  prose:
    'A ₹300,000 loan at 8% for 10 years with a capitalized 12-month moratorium from 2026-01-01 raises EMI from ₹3,639.83 to ₹4,229.78 while keeping maturity on 2036-01-01, at an additional interest cost of ₹20,036.88.',
} as const;

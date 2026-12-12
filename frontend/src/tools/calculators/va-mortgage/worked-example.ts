/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$500,000 first-use VA loan at 7.319%',
  inputs: {
    homePrice: 500000,
    downPayment: 0,
    downPaymentUnit: 'percent' as const,
    loanTermYears: 30,
    interestRatePercent: 7.319,
    eligibility: 'active_veteran' as const,
    usedVaLoanBefore: 'no' as const,
    serviceRelatedDisability: 'no' as const,
    fundingFeePayment: 'financed' as const,
  },
  outputs: {
    baseLoanAmount: 500000,
    fundingFeeRatePercent: 2.15,
    fundingFee: 10750,
    loanAmount: 510750,
    monthlyPayment: 3508.150786596324,
    paymentCount: 360,
  },
  prose:
    'On a $500,000 home with no down payment, a first-use 2.15% VA funding fee ($10,750 financed) yields a $510,750 loan and about $3,508.15 monthly payment over 30 years at 7.319% interest.',
} as const;
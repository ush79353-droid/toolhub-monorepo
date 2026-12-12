/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PKR 10,000 student loan at 5% with 8% origination from proceeds',
  inputs: {
    knownRate: 'nominal' as const,
    interestRate: 5,
    compoundFrequency: 'monthly' as const,
    loanAmount: 10000,
    termYears: 6,
    termMonths: 0,
    paymentFrequency: 'monthly' as const,
    prepaidFee: 200,
    loanedFee: 500,
    originationFeePercent: 8,
    originationFeeRepayment: 'from_loan' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    netLoanReceived: 9200,
    periodicPayment: 169.10179294523525,
    paymentCount: 72,
    totalInterest: 1675.329092056938,
    totalPayment: 12375.329092056938,
    totalFinanceCharge: 3175.329092056938,
    apr: 10.310030848792467,
    effectiveApr: 10.811450410807645,
    financedPrincipal: 10500,
    originationFeeAmount: 800,
    formattedPeriodicPayment: 'PKR\u00a0169.10',
    formattedApr: '10.31%',
    calloutMessage:
      'You receive a PKR\u00a09,200.00 loan after deducting the origination fee of PKR\u00a0800.00.',
  },
  prose:
    'A PKR 10,000 loan at 5% nominal (monthly) for 6 years with an 8% origination fee taken from proceeds yields PKR 9,200.00 net, a PKR 169.10 monthly payment, and about 10.31% APR.',
} as const;

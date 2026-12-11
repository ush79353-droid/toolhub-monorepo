/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PKR 100,000 business loan at 5% with 8% origination from proceeds',
  inputs: {
    knownRate: 'nominal' as const,
    interestRate: 5,
    compoundFrequency: 'monthly' as const,
    loanAmount: 100000,
    termYears: 10,
    termMonths: 0,
    paymentFrequency: 'monthly' as const,
    prepaidFee: 500,
    loanedFee: 1000,
    originationFee: 8,
    originationFeeRepayment: 'from_loan' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    netLoanReceived: 92000,
    periodicPayment: 1071.2617039146628,
    totalInterest: 27551.40446975954,
    totalPayment: 129051.40446975954,
    totalFinanceCharge: 37051.40446975954,
    apr: 7.187625129221526,
    effectiveApr: 7.429200956443482,
    totalPaymentsCount: 120,
    financedPrincipal: 101000,
    originationFeeAmount: 8000,
    calloutMessage:
      'You receive a PKR\u00a092,000.00 loan after deducting the origination fee of PKR\u00a08,000.00.',
  },
  prose:
    'A PKR 100,000 loan at 5% nominal (monthly) for 10 years with an 8% origination fee taken from proceeds yields PKR 92,000.00 net, a PKR 1,071.26 monthly payment, and about 7.19% APR.',
} as const;

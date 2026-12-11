/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$200,000 30-year mortgage at 6% with biweekly acceleration',
  inputs: {
    loanAmount: 200000,
    termMonths: 360,
    annualRatePercent: 6,
    compounding: 'monthly_uk_us' as const,
    mortgagePointsPercent: 0,
    upfrontFee: 0,
    extraPayment: 0,
  },
  outputs: {
    closingCosts: 0,
    withoutAcceleration: {
      periodicPayment: 1199.1010503055138,
      paymentCount: 360,
      totalInterest: 231676.37810997642,
      totalOfPayments: 431676.3781099775,
      termYears: 30,
      termMonths: 0,
    },
    biweekly: {
      periodicPayment: 599.5505251527569,
      paymentCount: 637,
      totalInterest: 181398.51430938664,
      totalOfPayments: 381398.5143093893,
      termYears: 24,
      termMonths: 5,
    },
    paymentDifference: 99.9250875254595,
    termSavedYears: 5,
    termSavedMonths: 7,
    interestDifference: -50277.86380058978,
    totalPaymentDifference: -50277.86380058824,
  },
  prose:
    'A $200,000 30-year mortgage at 6% (monthly compounding) has a $1,199.10 monthly payment; accelerated biweekly payments of $599.55 cut the term to 24 years 5 months and save about $50,277.86 in interest.',
} as const;

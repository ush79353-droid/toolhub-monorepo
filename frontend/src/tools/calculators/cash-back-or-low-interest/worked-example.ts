/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$50,000 car: $1,000 cash back at 5% vs 2% low rate',
  inputs: {
    cashBackAmount: 1000,
    highInterestRatePercent: 5,
    lowInterestRatePercent: 2,
    autoPrice: 50000,
    loanTermMonths: 60,
    downPayment: 10000,
    tradeInValue: 0,
    salesTaxPercent: 7,
    titleRegistrationFees: 2000,
    includeAllFeesInLoan: false,
  },
  outputs: {
    loanTermMonths: 60,
    cashBackAmount: 1000,
    cashBackOffer: {
      totalLoanAmount: 39000,
      salesTax: 3500.0000000000005,
      upfrontPayment: 15500,
      monthlyPayment: 735.9781121164287,
      totalLoanPayments: 44158.686726985725,
      totalLoanInterest: 5158.686726985725,
      totalCost: 59658.686726985725,
    },
    lowInterestOffer: {
      totalLoanAmount: 40000,
      salesTax: 3500.0000000000005,
      upfrontPayment: 15500,
      monthlyPayment: 701.1104021297599,
      totalLoanPayments: 42066.624127785595,
      totalLoanInterest: 2066.624127785595,
      totalCost: 57566.624127785595,
    },
    betterOffer: 'low-interest' as const,
    totalCostSavings: 2092.0625992001296,
    interestSavingsVsCashBack: 3092.0625992001296,
    verdictTitle: 'The Low Interest Rate Offer is Better!',
    verdictExplanation:
      'The low rate will save you $3,092.06 in interest, which is larger than the cash back of $1,000.00.',
  },
  prose:
    'On a $50,000 car with $10,000 down, the 2% low-rate offer beats $1,000 cash back at 5%, saving $2,092.06 overall.',
} as const;

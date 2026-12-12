/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stay 5 years: rent 2000/mo vs buy 300000',
  inputs: {
    stayingMonths: 60,
    moneyYouHave: 50000,
    monthlyRent: 2000,
    agentCommission: 0,
    otherRentCosts: 0,
    depositInterestPercent: 2,
    propertyCost: 300000,
    mortgageRatePercent: 5,
    loanTermMonths: 360,
    buyingCommissionPercent: 4,
    sellingCommissionPercent: 7,
    otherFeesPercent: 2.3,
    appreciationPercent: 2,
  },
  outputs: {
    depositInterestEarned: 5253.946326541103,
    totalRentCost: 114746.0536734589,
    rentCostMonthly: 1912.4342278909817,
    loanAmount: 250000,
    monthlyMortgagePayment: 1342.0540575303496,
    mortgageLeft: 229571.83021257972,
    futurePropertyValue: 331224.24096,
    buyingCommissionAmount: 12000,
    sellingCommissionAmount: 23185.6968672,
    otherFeesTotal: 34500,
    totalMortgagePayments: 80523.24345182098,
    totalBuyCost: 98556.52957160067,
    buyCostMonthly: 1642.6088261933444,
  },
  prose:
    'Staying 5 years with 50000 cash, renting at 2000/mo costs about 114746.05 total, while buying a 300000 property costs about 98556.53.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rent vs buy over 5 years',
  inputs: {
    stayingMonths: 60,
    moneyYouHave: 50000,
    monthlyRent: 1500,
    agentCommission: 0,
    otherRentCosts: 0,
    depositInterestPercent: 2,
    propertyCost: 300000,
    mortgageRatePercent: 5,
    loanTermMonths: 360,
    buyingCommissionPercent: 0,
    sellingCommissionPercent: 6,
    otherFeesPercent: 1,
    appreciationPercent: 3,
  },
  outputs: {
    depositInterestEarned: 5253.946326541103,
    totalRentCost: 84746.0536734589,
    rentCostMonthly: 1412.4342278909817,
    loanAmount: 250000,
    monthlyMortgagePayment: 1342.0540575303496,
    mortgageLeft: 229571.83021257972,
    futurePropertyValue: 347782.22229,
    buyingCommissionAmount: 0,
    sellingCommissionAmount: 20866.9333374,
    otherFeesTotal: 15000,
    totalMortgagePayments: 80523.24345182098,
    totalBuyCost: 48179.78471180069,
    buyCostMonthly: 802.9964118633449,
  },
  prose:
    'With $1,500 monthly rent and a $300,000 home ($50,000 down, 5% mortgage, 30-year term) over 60 months at 3% appreciation, total rent cost is about $84,746.05 versus total buy cost of about $48,179.78.',
} as const;

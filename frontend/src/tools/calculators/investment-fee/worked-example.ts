/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fees drag on a 10-year fund investment',
  inputs: {
    initialInvestment: 10000,
    salesLoadPercent: 2,
    annualReturnPercent: 10,
    annualOperatingFeesPercent: 2,
    durationYears: 10,
    turnoverCostPercent: 3,
    redemptionFeesPercent: 2,
    currency: 'PKR' as const,
  },
  outputs: {
    investedAmount: 9800,
    effectiveReturnPercent: 8,
    fundValueBeforeRedemption: 20863.464973273323,
    finalFundValue: 20446.195673807855,
    fundValueWithoutFees: 25937.424601000024,
    totalFees: 5491.228927192169,
    formattedInvestedAmount: '9,800.00',
    formattedEffectiveReturn: '8',
    formattedFundValueBeforeRedemption: '20,863.46',
    formattedFinalFundValue: '20,446.20',
    formattedFundValueWithoutFees: '25,937.42',
    formattedTotalFees: '5,491.23',
  },
  prose:
    'Investing 10000 with a 2% sales load, 10% return, 2% operating fees, 3% turnover, and 2% redemption over 10 years leaves a final fund value of 20446.195673807855 versus 25937.424601000024 without fees.',
} as const;

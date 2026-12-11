/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$280,000 net worth vs mid-income SCF mean',
  inputs: {
    assets: {
      primaryHome: 300000,
      holidayHome: 50000,
      otherRealEstate: 0,
      stocksAndInvestments: 80000,
      motorVehicles: 0,
      otherAssets: 10000,
      savingsAccounts: 30000,
      checkingAccounts: 10000,
      otherInvestments: 0,
    },
    liabilities: {
      mortgage: 180000,
      carLoan: 15000,
      personalLoan: 0,
      studentLoan: 0,
      leasePurchase: 0,
      consumerLoan: 0,
      creditCardDebt: 5000,
      otherDebt: 0,
    },
    currency: 'USD' as const,
    comparisonType: 'income' as const,
    comparisonGroupId: 'inc-40-59',
  },
  outputs: {
    totalAssets: 480000,
    totalLiabilities: 200000,
    netWorth: 280000,
    assetToLiabilityRatio: 2.4,
    meanUsd: 385400,
    medianUsd: 159300,
    differenceFromMean: -105400,
    percentVsMean: -27.34820965230929,
  },
  prose:
    'Assets of $480,000 minus liabilities of $200,000 give net worth of $280,000, which is $105,400 below the SCF mid-income group mean of $385,400.',
} as const;

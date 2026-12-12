/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple ROI with returned amount',
  inputs: {
    periodValue: 5,
    periodUnit: 'years' as const,
    initialInvestment: 10000,
    contributionFrequency: 'none' as const,
    contributionAmount: 0,
    rateOfReturnPercent: null,
    returnedAmount: 15000,
    sourceField: 'returned' as const,
    startDate: '2026-11-15',
    endDate: '2031-11-15',
    currency: 'PKR' as const,
  },
  outputs: {
    totalInvestment: 10000,
    totalContributions: 0,
    totalGainLoss: 5000,
    roiPercent: 50,
    returnedAmount: 15000,
    rateOfReturnPercent: 8.447177,
    years: 5,
    annualizedRoiPercent: 8.448381,
    annualizedYears: 4.999315537303217,
    currency: 'PKR',
    formattedRoiPercent: '50',
    formattedRateOfReturnPercent: '8.447177',
    formattedAnnualizedRoiPercent: '8.448381',
  },
  prose:
    'An initial investment of 10,000 PKR that returns 15,000 PKR over 5 years has a 50% ROI and an 8.448381% annualized ROI.',
} as const;

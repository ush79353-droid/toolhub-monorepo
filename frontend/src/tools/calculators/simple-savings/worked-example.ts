/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly savings with beginning deposits',
  inputs: {
    knownRate: 'interest-rate' as const,
    ratePercent: 1.3,
    initialSavings: 1000,
    termYears: 6,
    termMonths: 0,
    compounding: 'monthly' as const,
    depositAmount: 100,
    depositFrequency: 'monthly' as const,
    depositTiming: 'beginning' as const,
    adjustInflation: false,
    inflationPercent: 0,
    depositGrowthPercent: 0,
    resultCurrency: 'PKR' as const,
  },
  outputs: {
    apyPercent: 1.3077738726959387,
    nominalRatePercent: 1.3,
    finalBalance: 8573.216885642638,
    totalAdditionalDeposits: 7200,
    totalPrincipal: 8200,
    totalInterest: 373.21688564263786,
    realFinalBalance: null,
    inflationPercent: null,
    years: 6,
  },
  prose:
    'Starting with 1000 PKR, depositing 100 monthly at the beginning for 6 years at a 1.3% nominal rate compounded monthly grows to 8573.216885642638 PKR, including 373.21688564263786 in interest.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Conservative growth from age 0 to 18',
  inputs: {
    startingAge: 0,
    targetAge: 18,
    startingBalance: 1000,
    annualContribution: 5000,
    investmentScenario: 'conservative' as const,
    includeInflation: true,
    inflationRatePercent: 2.5,
    currency: 'USD' as const,
  },
  outputs: {
    investmentYears: 18,
    annualReturnPercent: 6,
    futureValueOfStartingBalance: 2854.34,
    futureValueOfContributions: 154528.26,
    totalContributions: 91000,
    investmentGrowth: 66382.6,
    finalBalance: 157382.6,
    inflationAdjustedBalance: 100908.36,
  },
  prose:
    'From age 0 to 18 with a 1,000 start, 5,000 annual contributions, and a 6% conservative return, the projected balance is 157,382.60 (about 100,908.36 after 2.5% inflation).',
} as const;

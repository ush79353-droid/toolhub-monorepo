/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five-year care cost with 4% inflation',
  inputs: {
    frequency: 'monthly' as const,
    careCost: 7500,
    annualCareCost: 90000,
    years: 5,
    inflationRatePercent: 4,
    currency: 'USD' as const,
  },
  outputs: {
    projectionYears: 5,
    finalYearCost: 105287.27040000002,
    totalEstimatedCost: 487469.0304000003,
    summaryText:
      'Based on your current care cost of $7,500.00 per month (annual baseline $90,000.00), an annual inflation rate of 4%, and a projection period of 5 years, your estimated total long-term care expense is $487,469.03.',
  },
  prose:
    'At $7,500.00 per month ($90,000.00 annual) with 4% inflation over 5 years, total estimated long-term care cost is $487,469.03 and final-year cost is 105287.27040000002.',
} as const;

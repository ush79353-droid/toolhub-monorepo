/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Compound interest with annual contributions',
  inputs: {
    initialInvestment: 20000,
    annualContribution: 5000,
    monthlyContribution: 0,
    contributionTiming: 'beginning' as const,
    interestRatePercent: 5,
    compounding: 'annually' as const,
    termYears: 5,
    termMonths: 0,
    taxRatePercent: 0,
    inflationRatePercent: 0,
  },
  outputs: {
    endingBalance: 54535.19531250016,
    totalPrincipal: 45000,
    totalContributions: 25000,
    totalInterest: 9535.19531250016,
    interestOnInitial: 5525.631250000086,
    interestOnContributions: 4009.5640625000706,
    inflationAdjustedBalance: 54535.19531250016,
    formattedEndingBalance: '54,535.20',
    formattedTotalInterest: '9,535.20',
  },
  prose:
    'A $20,000 initial investment plus $5,000 contributed at the start of each year for 5 years at 5% compounded annually grows to $54,535.20, of which $9,535.20 is interest.',
} as const;

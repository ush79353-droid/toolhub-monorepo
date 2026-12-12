/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100,000 at 10% for 2 years 6 months',
  inputs: {
    principal: 100_000,
    interestRatePercent: 10,
    termYears: 2,
    termMonths: 6,
    currency: 'PKR' as const,
  },
  outputs: {
    termYearsExact: 2.5,
    totalInterest: 25_000,
    finalBalance: 125_000,
    formattedTotalInterest: '25,000.00',
    formattedFinalBalance: '125,000.00',
  },
  prose:
    'A principal of 100,000 PKR at 10% simple interest for 2 years and 6 months earns 25,000.00 in interest, for a final balance of 125,000.00.',
} as const;

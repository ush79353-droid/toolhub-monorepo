/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Accelerated biweekly mortgage vs monthly',
  inputs: {
    mortgageAmount: 135_000,
    annualRatePercent: 4.5,
    termMonths: 240,
    interestMethod: 'monthly_us_uk' as const,
    paymentFrequency: 'accelerated_biweekly' as const,
    dueDate: '2026-11-18',
    periodicExtra: 0,
    periodicStartDate: '2026-11-18',
    lumpSum: 0,
    lumpSumDate: '2026-11-18',
    currency: 'PKR' as const,
  },
  outputs: {
    monthlyPayment: 854.0766578969605,
    originalPaymentCount: 240,
    originalTotalInterest: 69978.39789526608,
    originalPeriodicPayment: 854.0766578969605,
    originalPayoffDate: '2046-10-18',
    originalTermYears: 20,
    originalTermMonths: 0,
    withExtraPaymentCount: 458,
    withExtraTotalInterest: 60525.98630680911,
    withExtraPeriodicPayment: 427.0383289484802,
    withExtraPayoffDate: '2044-05-25',
    withExtraTermYears: 17,
    withExtraTermMonths: 7,
    termSavedYears: 2,
    termSavedMonths: 5,
    interestDifference: -9452.411588456976,
  },
  prose:
    'A PKR 135,000 mortgage at 4.5% for 240 months has a monthly payment of 854.08; switching to accelerated biweekly (427.04) pays off in 17 yrs 7 mos and saves about 9,452.41 in interest.',
} as const;

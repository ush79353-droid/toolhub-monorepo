/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Discount a future value over two periods',
  inputs: {
    futureValue: 12_100,
    periods: 2,
    interestRatePercent: 10,
    currency: 'PKR' as const,
  },
  outputs: {
    presentValue: 9999.999999999998,
    totalInterest: 2100.000000000002,
    presentValueDisplay: '10,000.00',
    totalInterestDisplay: '2,100.00',
  },
  prose:
    'A future value of 12,100 over 2 periods at 10% per period has present value 10,000.00 and total interest 2,100.00.',
} as const;

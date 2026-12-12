/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PVIFA at 5% for 10 periods',
  inputs: {
    interestRatePercent: 5,
    periods: 10,
  },
  outputs: {
    pvifa: 7.721734929184818,
    formattedPvifa: '7.72173493',
  },
  prose:
    'At a 5% period rate over 10 periods, the present value interest factor of an annuity (PVIFA) is 7.72173493.',
} as const;

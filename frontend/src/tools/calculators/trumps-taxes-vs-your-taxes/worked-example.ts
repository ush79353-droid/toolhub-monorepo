/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Your 3,202 tax vs Trump’s 750 reported figure',
  inputs: {
    userTax: 3202,
    trumpTax: 750,
  },
  outputs: {
    taxRatio: 4.269333333333333,
    taxDifference: 2452,
    percentageDifference: 326.93333333333334,
    availableForComparisons: 2452,
    formattedUserTax: '3,202.00',
    formattedTrumpTax: '750.00',
    formattedDifference: '2,452.00',
    formattedPercentageDifference: '326.93',
    formattedRatio: '4.2693',
  },
  prose:
    'Compared with a 750 reported Trump tax figure, a 3,202 tax is 4.2693× as much — a 2,452.00 difference (326.93%).',
} as const;

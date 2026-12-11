/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Miles per US gallon from distance and fuel',
  inputs: {
    miles: 100,
    usGallons: 5,
  },
  outputs: {
    mpg: 20,
  },
  prose:
    'Driving 100 miles on 5 US gallons yields 20 MPG.',
} as const;

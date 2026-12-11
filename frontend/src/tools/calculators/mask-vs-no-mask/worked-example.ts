/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mask worn with full adoption',
  inputs: {
    wearsMask: true,
    filtrationFraction: 0.8,
    r0: 2.5,
    adoptionFraction: 1,
  },
  outputs: {
    re: 0.09999999999999995,
    peopleWithoutMask: 20.01440644275711,
    peopleWithMask: 0.11093501186750426,
    peopleProtected: 19.903471430889606,
    livesSaved: 0.9951735715444804,
  },
  prose:
    'With R0 of 2.5, adoption 1, and filtration 0.8 while the index case wears a mask, Re is 0.09999999999999995, people protected are 19.903471430889606, and educational lives saved are 0.9951735715444804.',
} as const;

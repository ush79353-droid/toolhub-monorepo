/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mother A+ and father AB−',
  inputs: {
    motherBloodType: 'A+' as const,
    fatherBloodType: 'AB-' as const,
  },
  outputs: {
    abo: {
      A: 50,
      B: 12.5,
      AB: 37.5,
      O: 0,
    },
    rh: {
      positive: 75,
      negative: 25,
    },
  },
  prose:
    'With mother A+ and father AB−, offspring ABO chances are about 50% A, 12.5% B, 37.5% AB, and 0% O, with Rh about 75% positive and 25% negative.',
} as const;

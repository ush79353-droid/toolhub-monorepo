/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 mg lorazepam equivalents',
  inputs: {
    lorazepam: '1',
  },
  outputs: {
    activeSourceId: 'lorazepam' as const,
    convertedDoses: {
      midazolam_iv: 2,
      midazolam_po: 5,
      oxazepam: 15,
      secobarbital: 100,
      triazolam: 0.25,
      alprazolam: 0.5,
      lorazepam: 1,
      phenobarbital: 30,
      temazepam: 10,
      bromazepam: 3,
      chlordiazepoxide: 25,
      clonazepam: 0.5,
      clorazepate: 7.5,
      diazepam: 10,
      flurazepam: 15,
      quazepam: 10,
    },
  },
  prose:
    '1 mg lorazepam is approximately equivalent to 10 mg diazepam (and 0.5 mg alprazolam) on the educational 10 mg-diazepam equivalency table.',
} as const;

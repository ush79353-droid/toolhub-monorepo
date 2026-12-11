/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Vermeulen free T at 400 ng/dL',
  inputs: {
    albumin: 4.3,
    albuminUnit: 'g/dL' as const,
    totalTestosterone: 400,
    testosteroneUnit: 'ng/dL' as const,
    shbg: 40,
    shbgUnit: 'nmol/L' as const,
  },
  outputs: {
    freeNgDl: 7.2163636827799165,
    freePercent: 1.804090920694979,
    bioavailableNgDl: 169.11391413123368,
    bioavailablePercent: 42.27847853280842,
    formattedFree: '7.22',
    formattedBioavailable: '169.11',
    formattedFreePercent: '1.80',
    formattedBioavailablePercent: '42.28',
  },
  prose:
    'At albumin 4.3 g/dL, total testosterone 400 ng/dL, and SHBG 40 nmol/L, estimated free testosterone is 7.22 ng/dL (1.80%) and bioavailable is 169.11 ng/dL (42.28%).',
} as const;

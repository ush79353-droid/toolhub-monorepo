/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DASI with all activities answered No',
  inputs: {
    weightsYes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  outputs: {
    dasi: 0,
    vo2Peak: 9.6,
    mets: 2.742857142857143,
    formattedDasi: '0',
    formattedVo2: '9.6',
    formattedMets: '2.7',
  },
  prose:
    'With every DASI activity answered No, the index is 0, estimated VO₂peak is 9.6 mL/kg/min, and capacity is about 2.7 METs.',
} as const;

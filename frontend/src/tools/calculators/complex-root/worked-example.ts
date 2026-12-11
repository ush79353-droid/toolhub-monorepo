/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Square roots of 1',
  inputs: {
    re: 1,
    im: 0,
    n: 2,
    outputForm: 'both' as const,
    precision: 4,
    angleUnit: 'degrees' as const,
  },
  outputs: {
    rootMagnitude: 1,
    roots: [
      {
        k: 0,
        re: 1,
        im: 0,
        argDeg: 0,
        cartesianFormatted: '1.0000',
        polarFormatted: '1.0000∠0.0000°',
      },
      {
        k: 1,
        re: -1,
        im: 0,
        argDeg: 180,
        cartesianFormatted: '-1.0000',
        polarFormatted: '1.0000∠180.0000°',
      },
    ],
  },
  prose:
    'The two square roots of 1 are 1.0000 (at 0°) and −1.0000 (at 180°), each with magnitude 1.',
} as const;

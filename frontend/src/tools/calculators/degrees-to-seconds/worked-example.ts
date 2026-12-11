/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Degrees to arcseconds',
  inputs: {
    source: 'degrees' as const,
    value: 5,
  },
  outputs: {
    source: 'degrees' as const,
    degrees: 5,
    arcseconds: 18000,
    arcminutes: 300,
    radians: 0.08726646259971647,
    gradians: 5.555555555555555,
    revolutions: 0.013888888888888888,
  },
  prose: '5 degrees equals 18000 arcseconds (300 arcminutes).',
} as const;

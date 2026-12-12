/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '225/65 R17 overall diameter',
  inputs: {
    width: 225,
    widthUnit: 'mm' as const,
    aspectRatio: 65,
    construction: 'R' as const,
    rimDiameter: 17,
    rimUnit: 'in' as const,
  },
  outputs: {
    tireCode: '225/65 R17',
    sidewallHeightMm: 146.25,
    rimDiameterMm: 431.79999999999995,
    overallDiameterMm: 724.3,
    overallDiameterIn: 28.515748031496063,
    circumferenceMm: 2275.455558995087,
    revolutionsPerKm: 439.47243708931484,
    revolutionsPerMile: 707.2623297950663,
  },
  prose:
    'A 225/65 R17 tire has sidewall height 146.25 mm and overall diameter 724.3 mm (about 439.47 revolutions per km).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangle fence without gate',
  inputs: {
    lengthM: 30,
    widthM: 20,
    gateWidthM: 0,
  },
  outputs: {
    areaM2: 600,
    areaHa: 0.06,
    perimeterM: 100,
    gateWidthM: 0,
  },
  prose:
    'A 30×20 m rectangle has an area of 600 m² (0.06 ha) and a fence perimeter of 100 m with no gate opening.',
} as const;

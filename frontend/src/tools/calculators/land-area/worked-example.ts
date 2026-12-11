/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular plot in meters',
  inputs: {
    width: 10,
    widthUnit: 'm' as const,
    length: 20,
    lengthUnit: 'm' as const,
    outputUnit: 'm2' as const,
  },
  outputs: {
    area: 200,
  },
  prose:
    'A plot 10 m wide by 20 m long has an area of 200 m².',
} as const;

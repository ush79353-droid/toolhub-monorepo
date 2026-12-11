/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 10 meters to feet',
  inputs: {
    value: 10,
    fromUnit: 'm' as const,
    toUnit: 'ft' as const,
  },
  outputs: {
    result: 32.808398950131235,
  },
  prose:
    '10 meters converts to 32.808398950131235 feet.',
} as const;

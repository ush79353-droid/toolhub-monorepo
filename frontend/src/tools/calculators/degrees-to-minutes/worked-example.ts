/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Degrees to arcminutes',
  inputs: {
    source: 'degrees' as const,
    value: 45,
  },
  outputs: {
    source: 'degrees' as const,
    degrees: 45,
    arcminutes: 2700,
  },
  prose: '45 degrees equals 2700 arcminutes.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Metres to centimetres',
  inputs: {
    categoryId: 'length' as const,
    sourceUnitId: 'm',
    destUnitId: 'cm',
    value: 1,
  },
  outputs: {
    value: 100,
    display: '100',
  },
  prose: '1 metre equals 100 centimetres.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 meter to centimeters',
  inputs: {
    quantityId: 'length',
    value: 1,
    fromId: 'm',
    toId: 'cm',
  },
  outputs: {
    ok: true as const,
    value: 100,
    si: 1,
  },
  prose:
    'Converting 1 m within length gives 100 cm (SI base 1 m).',
} as const;

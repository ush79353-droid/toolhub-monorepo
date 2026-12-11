/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 meter to feet',
  inputs: {
    value: 1,
    category: 'length' as const,
    from: 'm' as const,
    to: 'ft' as const,
  },
  outputs: {
    ok: true as const,
    value: 3.280839895013123,
  },
  prose: '1 meter equals 3.280839895013123 feet.',
} as const;

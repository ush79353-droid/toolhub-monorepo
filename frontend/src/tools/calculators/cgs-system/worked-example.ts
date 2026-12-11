/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'SI length to CGS centimetres',
  inputs: {
    si: 1,
    quantity: 'length' as const,
  },
  outputs: {
    cgs: 100,
  },
  prose: '1 metre (SI) converts to 100 centimetres in the CGS system.',
} as const;

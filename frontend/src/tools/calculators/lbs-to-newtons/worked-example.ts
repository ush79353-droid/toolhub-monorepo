/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pounds-force to newtons',
  inputs: {
    source: 'lbf' as const,
    lbf: 10,
    newtons: null,
  },
  outputs: {
    source: 'lbf' as const,
    lbf: 10,
    newtons: 44.482216152605,
  },
  prose:
    '10 pounds-force converts to 44.482216152605 newtons.',
} as const;

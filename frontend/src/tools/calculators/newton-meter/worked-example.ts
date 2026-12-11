/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 N·m to foot-pounds',
  inputs: {
    source: 'first' as const,
    first: 10,
    second: null,
    firstUnit: 'Nm' as const,
    secondUnit: 'ftlbf' as const,
  },
  outputs: {
    nm: 10,
    first: 10,
    second: 7.3756214927726536,
  },
  prose:
    '10 N·m equals about 7.3756214927726536 ft·lbf (canonical value remains 10 N·m).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 knot to miles per hour',
  inputs: {
    value: 1,
    from: 'knot' as const,
    to: 'mph' as const,
  },
  outputs: {
    mph: 1.1507794480235427,
  },
  prose:
    '1 knot converts to 1.1507794480235427 miles per hour.',
} as const;

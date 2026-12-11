/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One mil to inches',
  inputs: {
    value: 1,
    from: 'mil' as const,
    to: 'in' as const,
  },
  outputs: {
    inches: 0.001,
  },
  prose:
    '1 mil equals 0.001 inches.',
} as const;

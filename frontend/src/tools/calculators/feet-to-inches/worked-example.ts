/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 foot to inches',
  inputs: {
    source: 'feet' as const,
    feet: 1,
    inches: null,
  },
  outputs: {
    feet: 1,
    inches: 12,
  },
  prose:
    '1 foot equals 12 inches.',
} as const;

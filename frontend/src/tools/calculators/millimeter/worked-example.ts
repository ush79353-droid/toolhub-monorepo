/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Millimeters to inches',
  inputs: {
    value: 25.4,
    from: 'mm' as const,
    to: 'in' as const,
  },
  outputs: {
    inches: 1,
  },
  prose:
    '25.4 millimeters equals 1 inch.',
} as const;

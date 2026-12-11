/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25.4 millimeters to inches',
  inputs: {
    source: 'mm' as const,
    mm: 25.4,
    inches: null,
  },
  outputs: {
    mm: 25.4,
    inches: 1,
    explanation: '25.4 mm ÷ 25.4 = 1 in',
  },
  prose:
    '25.4 millimeters equals 1 inch (25.4 mm ÷ 25.4 = 1 in).',
} as const;

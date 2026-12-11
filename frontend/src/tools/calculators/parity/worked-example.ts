/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mathematics parity of 10',
  inputs: {
    numberBase: '10' as const,
    raw: '10',
    value: 10,
  },
  outputs: {
    parityType: 'mathematics' as const,
    remainder: 0,
    parity: 'Even' as const,
    statusLabel: 'Even',
    explanation: '10 mod 2 = 0 → Even.',
  },
  prose:
    'In mathematics mode, 10 mod 2 equals 0, so 10 has even parity.',
} as const;

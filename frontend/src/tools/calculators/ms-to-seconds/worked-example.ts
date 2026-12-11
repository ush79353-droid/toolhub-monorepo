/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Milliseconds to seconds',
  inputs: {
    source: 'milliseconds' as const,
    milliseconds: 305,
  },
  outputs: {
    seconds: 0.305,
    display: '0.305',
    explanation: '305 ms ÷ 1000 = 0.305 s',
  },
  prose:
    '305 milliseconds equals 0.305 seconds (305 ms ÷ 1000 = 0.305 s).',
} as const;

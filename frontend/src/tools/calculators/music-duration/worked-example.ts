/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4/4 song length at 120 BPM',
  inputs: {
    bpm: 120,
    measures: 100,
    numerator: 4,
    denominator: 4,
    timeSignatureLabel: '4/4',
    beatUnit: 'quarter' as const,
  },
  outputs: {
    beatsPerMeasure: 4,
    totalSeconds: 200,
    phrase: '3 minutes 20 seconds',
    minutes: 3,
    seconds: 20,
  },
  prose:
    '100 measures of 4/4 at 120 BPM lasts 3 minutes 20 seconds (200 s).',
} as const;

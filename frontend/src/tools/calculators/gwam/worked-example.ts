/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GWAM from words and typing time',
  inputs: {
    totalWords: 200,
    timeValue: 90,
    timeUnit: 'seconds' as const,
  },
  outputs: {
    typingTimeMinutes: 1.5,
    gwam: 133.33333333333334,
  },
  prose:
    'Typing 200 words in 90 seconds (1.5 minutes) yields a GWAM of 133.33333333333334.',
} as const;

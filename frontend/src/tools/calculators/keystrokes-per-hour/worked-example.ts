/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '18 WPM to keystrokes per hour',
  inputs: {
    value: 18,
    source: 'wpm' as const,
    keystrokesPerWord: 5,
  },
  outputs: {
    wpm: 18,
    kpm: 90,
    kph: 5400,
    explanation:
      '18 words/min × 5 keystrokes/word × 60 min/hour = 5,400 keystrokes/hour.',
  },
  prose:
    'At 18 words per minute with 5 keystrokes per word, typing speed is 90 keystrokes per minute or 5,400 keystrokes per hour.',
} as const;

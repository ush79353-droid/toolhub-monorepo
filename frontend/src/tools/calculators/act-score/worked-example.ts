/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Composite from four section raw scores',
  inputs: {
    englishRaw: 45,
    mathRaw: 40,
    readingRaw: 30,
    scienceRaw: 30,
  },
  outputs: {
    englishScaled: 21,
    mathScaled: 27,
    readingScaled: 30,
    scienceScaled: 29,
    averageExact: 26.75,
    composite: 27,
    summaryText: 'Composite 27 (E21 M27 R30 S29)',
  },
  prose:
    'Raw scores English 45, Math 40, Reading 30, and Science 30 scale to 21, 27, 30, and 29 for a composite of 27.',
} as const;

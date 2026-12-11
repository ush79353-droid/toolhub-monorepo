/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Integer zero to words',
  inputs: {
    raw: '0',
    mode: 'words' as const,
    numbering: 'international' as const,
    english: 'american' as const,
    hyphenate: true,
    decimalMode: 'digit' as const,
    letterCase: 'lowercase' as const,
    currency: 'USD' as const,
    checkMinorStyle: 'fraction' as const,
  },
  outputs: {
    words: 'zero',
    groupedDisplay: '0',
  },
  prose: 'The number 0 converts to the words “zero”.',
} as const;

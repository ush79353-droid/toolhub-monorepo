/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Twenty-five dollars in words',
  inputs: {
    amountRaw: '25',
    currency: 'USD' as const,
    letterCase: 'lowercase' as const,
    format: 'standard' as const,
    numbering: 'international' as const,
    allowRound: false,
  },
  outputs: {
    currency: 'USD',
    currencyName: 'US Dollar',
    formattedAmount: '$25.00',
    words: 'twenty-five dollars',
    wordsRawLower: 'twenty-five dollars',
    format: 'standard',
    letterCase: 'lowercase',
    numbering: 'international',
    major: '25',
    minor: '0',
    explanation: 'US Dollar (USD) · standard · international',
  },
  prose:
    'The amount $25.00 is written in words as twenty-five dollars.',
} as const;

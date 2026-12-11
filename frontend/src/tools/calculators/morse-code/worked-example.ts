/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Translate SOS to Morse code',
  inputs: {
    mode: 'english-to-morse' as const,
    text: 'SOS',
  },
  outputs: {
    mode: 'english-to-morse',
    input: 'SOS',
    output: '... --- ...',
    morseForAudio: '... --- ...',
    characterCount: 3,
    wordCount: 1,
    summaryText: 'Morse: ... --- ...',
    explanation: 'Translated 3 character(s) into Morse (1 word(s)).',
  },
  prose:
    'Translating SOS to Morse code yields ... --- ... (3 characters, 1 word).',
} as const;

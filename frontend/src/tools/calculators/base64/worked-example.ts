/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Encode hello to Base64',
  inputs: {
    mode: 'encode' as const,
    text: 'hello',
  },
  outputs: {
    output: 'aGVsbG8=',
  },
  prose:
    'Encoding the text "hello" produces the Base64 string aGVsbG8=.',
} as const;

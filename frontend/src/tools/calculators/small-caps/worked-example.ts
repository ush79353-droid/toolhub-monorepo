/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lowercase hello world to small caps',
  inputs: {
    text: 'hello world',
  },
  outputs: {
    output: 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ',
  },
  prose:
    'The text “hello world” converts to Unicode small caps as “ʜᴇʟʟᴏ ᴡᴏʀʟᴅ”.',
} as const;

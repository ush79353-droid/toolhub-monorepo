/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bold Serif Hello World 123',
  inputs: {
    text: 'Hello World 123',
    styleId: 'bold-serif' as const,
  },
  outputs: {
    boldSerif: '𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝 𝟏𝟐𝟑',
  },
  prose:
    'The text “Hello World 123” in Bold Serif Unicode becomes 𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝 𝟏𝟐𝟑.',
} as const;

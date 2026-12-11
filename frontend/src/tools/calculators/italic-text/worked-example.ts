/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Serif italic Unicode for Hello World',
  inputs: {
    text: 'Hello World',
    style: 'serif-italic' as const,
  },
  outputs: {
    transformed: '𝐻𝑒𝑙𝑙𝑜 𝑊𝑜𝑟𝑙𝑑',
  },
  prose:
    'The text "Hello World" in serif italic Unicode becomes 𝐻𝑒𝑙𝑙𝑜 𝑊𝑜𝑟𝑙𝑑.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bold script Hello',
  inputs: {
    text: 'Hello',
    styleId: 'bold-script',
  },
  outputs: {
    value: '𝓗𝓮𝓵𝓵𝓸',
  },
  prose:
    'Transforming “Hello” with the bold-script style yields 𝓗𝓮𝓵𝓵𝓸.',
} as const;

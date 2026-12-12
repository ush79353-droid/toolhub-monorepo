/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HELLO to Wingdings glyphs',
  inputs: {
    text: 'HELLO',
    mode: 'text-to-wingdings' as const,
  },
  outputs: {
    output: '☟☜☹☹🏳',
    unsupportedCount: 0,
  },
  prose:
    'HELLO in text-to-wingdings mode becomes ☟☜☹☹🏳 with zero unsupported characters.',
} as const;
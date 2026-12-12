/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hello World with strikethrough overlays',
  inputs: {
    text: 'Hello World',
  },
  outputs: {
    strikethrough: 'H̶e̶l̶l̶o̶ W̶o̶r̶l̶d̶',
    shortStroke: 'H̵e̵l̵l̵o̵ W̵o̵r̵l̵d̵',
    solidus: 'H̸e̸l̸l̸o̸ W̸o̸r̸l̸d̸',
    censored: 'H████ W████',
  },
  prose:
    'The text “Hello World” becomes strikethrough “H̶e̶l̶l̶o̶ W̶o̶r̶l̶d̶” and censored “H████ W████”.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Equal AST and ALT enzymes',
  inputs: {
    ast: 40,
    alt: 40,
  },
  outputs: {
    ratio: 1,
    formattedRatio: '1',
  },
  prose:
    'When AST is 40 U/L and ALT is 40 U/L, the AST/ALT (De Ritis) ratio is 1.',
} as const;

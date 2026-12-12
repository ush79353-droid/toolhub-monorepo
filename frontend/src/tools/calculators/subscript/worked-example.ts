/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'H2O subscript and x2 superscript',
  inputs: {
    subscriptText: 'H2O',
    superscriptText: 'x2',
  },
  outputs: {
    subscript: 'H₂O',
    superscript: 'ˣ²',
  },
  prose:
    'The text “H2O” becomes subscript “H₂O”, and “x2” becomes superscript “ˣ²”.',
} as const;

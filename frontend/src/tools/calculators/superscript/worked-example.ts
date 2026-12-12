/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'x2 to superscript and H2O to subscript',
  inputs: {
    superscriptText: 'x2',
    subscriptText: 'H2O',
  },
  outputs: {
    superscript: 'ˣ²',
    subscript: 'H₂O',
    summaryText: 'Superscript Generator\n\nSuperscript: ˣ²\nSubscript: H₂O',
  },
  prose:
    'Converting “x2” yields superscript ˣ², and “H2O” yields subscript H₂O.',
} as const;

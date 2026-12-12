/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Arabic 2026 to Roman',
  inputs: {
    value: '2026',
    direction: 'arabic-to-roman' as const,
  },
  outputs: {
    direction: 'arabic-to-roman',
    input: '2026',
    output: 'MMXXVI',
    arabic: 2026,
    roman: 'MMXXVI',
    formula: '2026 = MMXXVI',
  },
  prose:
    'The Arabic number 2026 converts to the Roman numeral MMXXVI.',
} as const;

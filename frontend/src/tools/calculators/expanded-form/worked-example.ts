/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Expanded form of 47',
  inputs: {
    raw: '47',
    kind: 'whole' as const,
  },
  outputs: {
    displayInput: '47',
    expandedSum: '40+7',
    expandedMultiplication: '4×10+7×1',
    expandedExponential: '4×10^1+7×10^0',
    primaryResult: '47 = 40+7',
    digitCount: 2,
    nonzeroCount: 2,
    verified: true,
    reconstructed: '47',
  },
  prose:
    'The whole number 47 expands to 40+7 (4×10 + 7×1), with 2 nonzero place values.',
} as const;

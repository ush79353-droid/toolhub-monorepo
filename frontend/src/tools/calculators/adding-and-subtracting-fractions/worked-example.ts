/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add one-half and one-third',
  inputs: {
    operation: 'add' as const,
    format: 'simple' as const,
    first: { whole: '', numerator: '1', denominator: '2' },
    second: { whole: '', numerator: '1', denominator: '3' },
  },
  outputs: {
    simplifiedLabel: '5/6',
    primaryResult: '5/6',
    expression: '1/2 + 1/3',
    lcd: 6,
  },
  prose:
    'Adding 1/2 and 1/3 gives 5/6.',
} as const;

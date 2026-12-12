/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '(3 + 2)² simple sum',
  inputs: {
    a: 3,
    b: 2,
    form: 'sum' as const,
  },
  outputs: {
    mode: 'simple',
    form: 'sum',
    original: '(3 + 2)²',
    expanded: '25',
    primaryResult: '25',
    a2: 9,
    middle: 12,
    b2: 4,
    explanation: '(3 + 2)² = 25',
  },
  prose:
    '(3 + 2)² expands to 9 + 12 + 4 = 25.',
} as const;

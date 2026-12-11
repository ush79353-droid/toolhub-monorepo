/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add two decimals',
  inputs: {
    mode: 'add' as const,
    a: '12.45',
    b: '3.25',
    precision: '2',
  },
  outputs: {
    value: 15.7,
    formattedValue: '15.7',
    primaryResult: '12.45 + 3.25 = 15.7',
  },
  prose:
    'Adding 12.45 and 3.25 gives 15.7 (12.45 + 3.25 = 15.7).',
} as const;

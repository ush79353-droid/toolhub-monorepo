/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Feet to miles at one mile',
  inputs: {
    source: 'feet' as const,
    feet: 5280,
    miles: null,
  },
  outputs: {
    source: 'feet' as const,
    feet: 5280,
    miles: 1,
    explanation: '5280 ft ÷ 5280 = 1 mi',
  },
  prose:
    'Converting 5280 feet gives 1 mile (5280 ft ÷ 5280 = 1 mi).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 decagrams to grams',
  inputs: {
    source: 'dag' as const,
    dag: 5,
    g: null,
  },
  outputs: {
    source: 'dag' as const,
    dag: 5,
    g: 50,
    dagDisplay: '5',
    gDisplay: '50',
  },
  prose:
    '5 decagrams equal 50 grams (1 dag = 10 g).',
} as const;

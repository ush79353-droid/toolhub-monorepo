/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five consecutive integers from 5',
  inputs: {
    mode: 'consecutive' as const,
    kind: 'integer' as const,
    start: 5,
    count: 5,
  },
  outputs: {
    mode: 'consecutive',
    kind: 'integer',
    start: 5,
    end: 9,
    count: 5,
    commonDifference: 1,
    sequence: [5, 6, 7, 8, 9],
    sum: 35,
    average: 7,
    formattedSequence: '5, 6, 7, 8, 9',
    primaryResult: '5, 6, 7, 8, 9',
    explanation: 'Generated 5 consecutive integers starting at 5.',
  },
  prose:
    'Five consecutive integers starting at 5 are 5, 6, 7, 8, 9, with sum 35 and average 7.',
} as const;

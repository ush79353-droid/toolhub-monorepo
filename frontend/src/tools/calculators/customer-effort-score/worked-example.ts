/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CES from 1–5 response counts',
  inputs: {
    scale: 5 as const,
    responses: { 1: 10, 2: 5, 3: 3, 4: 5, 5: 5 },
  },
  outputs: {
    totalResponses: 28,
    weightedSum: 74,
    ces: 2.642857142857143,
    lowEffortCount: 15,
    neutralCount: 3,
    highEffortCount: 10,
    lowEffortPercentage: 53.57142857142857,
    neutralPercentage: 10.714285714285714,
    highEffortPercentage: 35.714285714285715,
    median: 2,
    modes: [1],
    band: 'low',
    formattedCes: '2.64',
  },
  prose:
    'With 28 responses on a 1–5 scale (10 rated 1, 5 rated 2, 3 rated 3, 5 rated 4, and 5 rated 5), the Customer Effort Score is 2.64 (low effort).',
} as const;

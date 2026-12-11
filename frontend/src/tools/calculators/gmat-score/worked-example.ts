/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GMAT total from section scores 82/81/80',
  inputs: {
    quant: 82,
    verbal: 81,
    dataInsights: 80,
  },
  outputs: {
    estimatedTotal: 625,
    percentile: 78.2,
  },
  prose:
    'Section scores of Quant 82, Verbal 81, and Data Insights 80 estimate a GMAT total of 625 (78.2th percentile).',
} as const;

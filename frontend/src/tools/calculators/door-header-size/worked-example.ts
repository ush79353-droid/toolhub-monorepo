/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4x4 header max span in meters',
  inputs: {
    size: '4x4' as const,
    spanUnit: 'm' as const,
  },
  outputs: {
    maxSpanIn: 48,
    maxSpanDisplay: 1.2192,
    spanUnit: 'm',
    recommendedSize: '4x4',
    interpretation:
      'Nominal 4x4 supports about 1.2192 m maximum rough opening (chart).',
  },
  prose:
    'A nominal 4x4 door header supports about 48 in (1.2192 m) maximum rough opening on the chart.',
} as const;

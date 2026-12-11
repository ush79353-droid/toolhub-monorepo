/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'WHO median weight-for-age at 24 months (girl)',
  inputs: {
    ageMonths: 24,
    sex: 'girl' as const,
    indicator: 'wfa' as const,
    value: 11.4775,
  },
  outputs: {
    zScore: 0,
    percentile: 50.000000050000004,
    median: 11.4775,
    formattedValue: '11.48',
    formattedZScore: '0.00',
    formattedPercentile: '50.0',
    formattedMedian: '11.48',
  },
  prose:
    'A 24-month-old girl weighing the WHO median 11.4775 kg is at about the 50.0th percentile for weight-for-age (z-score 0.00).',
} as const;

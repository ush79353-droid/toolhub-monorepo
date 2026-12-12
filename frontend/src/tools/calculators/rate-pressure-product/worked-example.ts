/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HR 150 × SBP 160',
  inputs: {
    heartRateText: '150',
    systolicBpText: '160',
  },
  outputs: {
    product: 24000,
    statusHeadline: 'Rate-pressure product',
    statusDetail:
      'RPP = 150 × 160 = 24,000 bpm·mmHg (raw double product; no scaling).',
  },
  prose:
    'A maximum heart rate of 150 bpm and systolic BP of 160 mmHg give a rate-pressure product of 24,000 bpm·mmHg.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One million in lakh',
  inputs: {
    million: '1',
  },
  outputs: {
    millionDisplay: '1',
    lakhDisplay: '10',
    absoluteInternational: '1,000,000',
    absoluteIndian: '10,00,000',
  },
  prose:
    '1 million equals 10 lakh (1,000,000 internationally, or 10,00,000 in Indian grouping).',
} as const;

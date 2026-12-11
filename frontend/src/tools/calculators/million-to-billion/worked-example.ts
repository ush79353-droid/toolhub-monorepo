/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One thousand million is one billion',
  inputs: {
    million: '1000',
  },
  outputs: {
    billionDisplay: '1',
    fullNumberDisplay: '1000000000',
    millionDisplay: '1000',
    fullNumberGrouped: '1,000,000,000',
  },
  prose:
    '1000 million equals 1 billion, or 1,000,000,000 as a full number.',
} as const;

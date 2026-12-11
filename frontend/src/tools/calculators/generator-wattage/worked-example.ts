/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Total running watts for three appliances',
  inputs: {
    lines: [
      { contributionRunningWatts: 700, enabled: true },
      { contributionRunningWatts: 150, enabled: true },
      { contributionRunningWatts: 80, enabled: true },
    ],
  },
  outputs: {
    totalRunningWatts: 930,
  },
  prose:
    'Enabled loads of 700 W, 150 W, and 80 W total 930 W of running demand.',
} as const;

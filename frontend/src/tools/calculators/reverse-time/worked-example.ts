/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two events per second',
  inputs: {
    value: 2,
    unit: 'second',
  },
  outputs: {
    intervalValue: 0.5,
    intervalUnit: 'second',
    secondsPerOccurrence: 0.5,
    frequencyHz: 2,
    primaryLine: '0.5 seconds per event',
  },
  prose:
    'A frequency of 2 events per second means 0.5 seconds per event.',
} as const;

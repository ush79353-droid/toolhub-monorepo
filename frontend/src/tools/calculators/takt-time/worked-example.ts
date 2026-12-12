/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple takt time 3 hours / 500 units',
  inputs: {
    availableHours: 3,
    demand: 500,
  },
  outputs: {
    availableSeconds: 10800,
    taktSecondsPerUnit: 21.6,
    displayValue: 21.6,
    displayUnit: 'seconds' as const,
    displayLabel: '21.6 seconds',
  },
  prose:
    'With 3 hours (10,800 seconds) available and demand of 500 units, takt time is 21.6 seconds per unit.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Solve value at $500/hour for 40 hours',
  inputs: {
    solveFor: 'value' as const,
    rate: 500,
    rateUnit: 'hours' as const,
    time: 40,
    timeUnit: 'hours' as const,
    value: null,
  },
  outputs: {
    value: 20000,
    solvedField: 'value' as const,
    rate: 500,
    time: 40,
  },
  prose:
    'At $500 per hour for 40 hours, the billable value is $20,000.',
} as const;

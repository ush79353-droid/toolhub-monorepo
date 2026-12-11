/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cost per minute for a session',
  inputs: {
    cost: 40,
    duration: 60,
    unit: 'min' as const,
  },
  outputs: {
    costPerMinute: 0.6666666666666666,
  },
  prose:
    'A cost of 40 over 60 minutes is 0.6666666666666666 per minute.',
} as const;

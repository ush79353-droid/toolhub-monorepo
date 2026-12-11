/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Month-over-month rise from 100 to 120',
  inputs: {
    month1: 100,
    month2: 120,
  },
  outputs: {
    percent: 20,
    formatted: '+20.00',
    status: 'valid' as const,
    warning: null,
    interpretation:
      'Month-over-month increased by 20.00%. Economic meaning depends on the metric.',
  },
  prose:
    'A month-over-month change from 100 to 120 is +20.00%.',
} as const;

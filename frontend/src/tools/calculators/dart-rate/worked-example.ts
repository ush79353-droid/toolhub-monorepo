/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DART rate from incidents and hours',
  inputs: {
    incidents: 5,
    hoursWorked: 400000,
  },
  outputs: {
    dartRate: 2.5,
    formattedDartRate: '2.50',
    normalizationFactor: 200000,
  },
  prose:
    'With 5 DART incidents and 400,000 employee hours worked, the DART rate is 2.50 per 100 full-time-equivalent workers.',
} as const;

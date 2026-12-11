/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Metric ACH for a 40 m² room',
  inputs: {
    area: 40,
    areaUnit: 'sqm' as const,
    height: 2.5,
    heightUnit: 'm' as const,
    airflow: 10,
    volumeUnit: 'm3' as const,
    timeUnit: 'min' as const,
  },
  outputs: {
    volumeCubicMeters: 100,
    airflowM3PerHour: 600,
    ach: 6,
    formattedAch: '6',
  },
  prose:
    'A 40 m² room with 2.5 m ceilings and 10 m³/min airflow has an ACH of 6.',
} as const;

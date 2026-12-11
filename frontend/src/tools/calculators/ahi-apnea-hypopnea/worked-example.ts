/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mild AHI from apneas and hypopneas',
  inputs: {
    apneas: 20,
    hypopneas: 10,
    sleepHours: 6,
    sleepMinutes: 0,
  },
  outputs: {
    ahi: 5,
    totalEvents: 30,
    sleepHoursExact: 6,
    severity: 'mild',
    severityLabel: 'Mild sleep apnea',
    formattedAhi: '5',
  },
  prose:
    'With 20 apneas and 10 hypopneas over 6 hours of sleep, AHI is 5 events/hour (mild sleep apnea).',
} as const;

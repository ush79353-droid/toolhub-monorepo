/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wake times after a 23:00 bedtime',
  inputs: {
    latencyMinutes: 15,
    cycleMinutes: [90, 90, 90, 90, 90, 90],
    bedtimeMinutes: 1380,
    wakeMinutes: null,
    averageSleepHours: null,
  },
  outputs: {
    primaryCycles: 5,
    primaryTimeLabel: '06:45',
    primarySleepMinutes: 450,
    suggestionTimeLabels: ['03:45', '05:15', '06:45', '08:15'],
  },
  prose:
    'After a 23:00 bedtime with 15 minutes latency, five 90-minute cycles suggest waking at 06:45 (450 minutes of sleep).',
} as const;
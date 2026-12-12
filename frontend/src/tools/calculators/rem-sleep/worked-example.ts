/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five 90-minute cycles after 23:00 bedtime',
  inputs: {
    bedtimeMinutes: 1380,
    latencyMinutes: 15,
    cycleCount: 5,
    cycleLengthMinutes: 90,
  },
  outputs: {
    sleepOnsetLabel: '23:15',
    wakeLabel: '06:45',
    remEndLabels: ['00:45', '02:15', '03:45', '05:15', '06:45'],
    totalSleepMinutes: 450,
  },
  prose:
    'Going to bed at 23:00 with 15 minutes latency and five 90-minute cycles puts sleep onset at 23:15 and wake-up at 06:45 (450 minutes of sleep).',
} as const;

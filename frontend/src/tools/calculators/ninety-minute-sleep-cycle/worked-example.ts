/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedtime 23:00 with 15-minute latency',
  inputs: {
    latencyMinutes: 15,
    cycleMinutes: [90, 90, 90, 90, 90, 90],
    bedtimeMinutes: 1380,
    wakeMinutes: null,
    averageSleepHours: 5,
  },
  outputs: {
    fiveCycleWakeTimeLabel: '06:45',
    mortalityRelativeRisk: 1.04,
    mortalityPercentIncrease: 4,
  },
  prose:
    'With bedtime at 23:00, 15 minutes of latency, and 90-minute cycles, five cycles wake you at 06:45; 5 hours of nighttime sleep associates with a relative risk of 1.04 (+4% vs 7 h).',
} as const;

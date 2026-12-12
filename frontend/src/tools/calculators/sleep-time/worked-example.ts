/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedtimes for a 07:00 wake',
  inputs: {
    wakeMinutes: 420,
    latencyMinutes: 15,
    cycleMinutes: [90, 90, 90, 90, 90, 90],
  },
  outputs: {
    primaryCycles: 5,
    primaryTimeLabel: '23:15',
    primarySleepMinutes: 450,
    suggestionTimeLabels: ['02:15', '00:45', '23:15', '21:45'],
  },
  prose:
    'To wake at 07:00 with 15 minutes latency and five 90-minute cycles, go to bed at 23:15 (450 minutes of sleep).',
} as const;

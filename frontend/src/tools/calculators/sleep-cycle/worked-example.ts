/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedtimes for a 06:45 wake',
  inputs: {
    mode: 'wake' as const,
    clockMinutes: 405,
    latencyMinutes: 15,
    cycleLengthMinutes: 90,
  },
  outputs: {
    primaryCycles: 5,
    primaryTimeLabel: '23:00',
    primarySleepMinutes: 450,
    suggestionTimeLabels: ['02:00', '00:30', '23:00', '21:30'],
  },
  prose:
    'To wake at 06:45 with 15 minutes latency and five 90-minute cycles, go to bed at 23:00 (450 minutes of sleep).',
} as const;

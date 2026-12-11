/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wake at 07:00 with 15-minute latency',
  inputs: {
    wakeMinutes: 420,
    latencyMinutes: 15,
    cycleMinutes: [90, 90, 90, 90, 90, 90],
  },
  outputs: {
    bedtimeSuggestions: [
      { cycles: 3, sleepMinutes: 270, totalMinutes: 285, bedtimeLabel: '02:15' },
      { cycles: 4, sleepMinutes: 360, totalMinutes: 375, bedtimeLabel: '00:45' },
      { cycles: 5, sleepMinutes: 450, totalMinutes: 465, bedtimeLabel: '23:15' },
      { cycles: 6, sleepMinutes: 540, totalMinutes: 555, bedtimeLabel: '21:45' },
    ],
  },
  prose:
    'To wake at 07:00 with a 15-minute fall-asleep latency and 90-minute cycles, a 5-cycle night means bedtime at 23:15 (and 6 cycles at 21:45).',
} as const;

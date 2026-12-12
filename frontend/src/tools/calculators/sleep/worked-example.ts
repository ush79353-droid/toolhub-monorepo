/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedtimes for a 6:00 AM wake',
  inputs: {
    mode: 'wake' as const,
    clock: { hour: '6', minute: '00', meridiem: 'AM' as const },
    settings: {
      cycleLengthMinutes: 90,
      latencyMinutes: 15,
      minCycles: 3,
      maxCycles: 6,
    },
  },
  outputs: {
    primaryCycles: 6,
    primaryTimeLabel12: '8:45 PM',
    primarySleepLabel: '9 hours',
    suggestionTimeLabels12: ['8:45 PM', '10:15 PM', '11:45 PM', '1:15 AM'],
  },
  prose:
    'To wake at 6:00 AM with 90-minute cycles and 15 minutes to fall asleep, a 6-cycle bedtime is 8:45 PM (9 hours of sleep).',
} as const;

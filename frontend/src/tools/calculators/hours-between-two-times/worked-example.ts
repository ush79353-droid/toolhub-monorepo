/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '9 AM to 5 PM same day',
  inputs: {
    format: '12-hour' as const,
    start: { hours: 9, minutes: 0, seconds: 0, period: 'AM' as const },
    end: { hours: 5, minutes: 0, seconds: 0, period: 'PM' as const },
  },
  outputs: {
    totalSeconds: 28800,
    hours: 8,
    minutes: 0,
    seconds: 0,
    durationLabel: '8 hrs 0 min 0 sec',
    startLabel: '9:00:00 AM',
    endLabel: '5:00:00 PM',
    overnight: false,
  },
  prose:
    'From 9:00:00 AM to 5:00:00 PM is 8 hrs 0 min 0 sec (28,800 seconds) on the same calendar day.',
} as const;

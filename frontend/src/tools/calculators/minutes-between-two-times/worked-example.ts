/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 PM to 9 PM in minutes',
  inputs: {
    format: '12-hour' as const,
    start: { hours: 3, minutes: 0, seconds: 0, period: 'PM' as const },
    end: { hours: 9, minutes: 0, seconds: 0, period: 'PM' as const },
    durationUnit: 'minutes' as const,
  },
  outputs: {
    totalSeconds: 21600,
    totalMinutes: 360,
    totalHours: 6,
    hours: 6,
    minutes: 0,
    seconds: 0,
    primaryValue: 360,
    primaryLabel: '360 minutes',
    startLabel: '3:00:00 PM',
    endLabel: '9:00:00 PM',
    overnight: false,
  },
  prose:
    'From 3:00:00 PM to 9:00:00 PM is 360 minutes (6 hours).',
} as const;

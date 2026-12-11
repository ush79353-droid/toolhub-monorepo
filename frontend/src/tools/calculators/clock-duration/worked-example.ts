/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 AM to 5 PM workday',
  inputs: {
    format: '12-hour' as const,
    start: { hours: 8, minutes: 0, seconds: 0, period: 'AM' as const },
    end: { hours: 5, minutes: 0, seconds: 0, period: 'PM' as const },
  },
  outputs: {
    totalSeconds: 32400,
    hours: 9,
    minutes: 0,
    seconds: 0,
    primaryLabel: '9 hours, 0 minutes, 0 seconds',
    startLabel: '8:00:00 AM',
    endLabel: '5:00:00 PM',
    formatLabel: '12-hour',
    overnight: false,
  },
  prose:
    'From 8:00:00 AM to 5:00:00 PM the clock duration is 9 hours, 0 minutes, 0 seconds (32,400 seconds).',
} as const;

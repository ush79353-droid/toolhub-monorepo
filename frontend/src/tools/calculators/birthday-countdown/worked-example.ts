/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Seven days from 2026-12-03 17:00 to 2026-12-10 17:00',
  inputs: {
    fromIsoLocal: '2026-12-03T17:00:00',
    toIsoLocal: '2026-12-10T17:00:00',
  },
  outputs: {
    totalMilliseconds: 604800000,
    totalSeconds: 604800,
    totalDays: 7,
    days: 7,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
    isValid: true,
    formattedCountdown: '7 days, 00:00:00',
    statusMessage:
      'Your birthday is in 7 days, 0 hours, 0 minutes, and 0 seconds.',
  },
  prose:
    'From December 3, 2026 at 5:00 PM to December 10, 2026 at 5:00 PM is exactly 7 days, 00:00:00 remaining.',
} as const;

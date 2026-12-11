/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Same-day countdown from 9 AM to 4 PM',
  inputs: {
    fromIsoLocal: '2026-08-08T09:00:00',
    toIsoLocal: '2026-08-08T16:00:00',
  },
  outputs: {
    totalMilliseconds: 25200000,
    totalSeconds: 25200,
    totalMinutes: 420,
    totalHours: 7,
    totalDays: 0.2916666666666667,
    days: 0,
    hours: 7,
    minutes: 0,
    seconds: 0,
    isZero: false,
    isValid: true,
    formattedHours: '7 hours',
    formattedBreakdown: '7 hours',
    fromLabel: 'August 8, 2026 at 9:00:00 AM',
    toLabel: 'August 8, 2026 at 4:00:00 PM',
  },
  prose:
    'From August 8, 2026 at 9:00:00 AM to August 8, 2026 at 4:00:00 PM is 7 hours (420 minutes).',
} as const;

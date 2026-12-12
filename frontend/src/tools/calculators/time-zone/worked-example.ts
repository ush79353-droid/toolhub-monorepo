/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Karachi noon to London in winter',
  inputs: {
    date: '2026-01-15',
    time: '12:00',
    hourCycle: 'h12' as const,
    fromZone: 'Asia/Karachi',
    toZone: 'Europe/London',
    disambiguation: 'earlier' as const,
    fromSearch: '',
    toSearch: '',
  },
  outputs: {
    status: 'unique' as const,
    sourceOffset: 'UTC+05:00',
    convertedOffset: 'UTC+00:00',
    convertedDate: '2026-01-15',
    convertedTime: '07:00',
    convertedTime12: '7:00 AM',
    dayDelta: 0,
    offsetDiffMinutes: -300,
    primaryValue: 'January 15, 2026 · 7:00 AM',
  },
  prose:
    'On 2026-01-15 at 12:00 in Asia/Karachi (UTC+05:00), the time in Europe/London is 7:00 AM on the same calendar day (UTC+00:00, −5 hours).',
} as const;

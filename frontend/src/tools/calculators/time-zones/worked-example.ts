/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Karachi 17:00 to London',
  inputs: {
    date: '2026-11-15',
    time: '17:00',
    fromZoneId: 'karachi' as const,
    toZoneId: 'london' as const,
    disambiguation: 'earlier' as const,
  },
  outputs: {
    status: 'unique' as const,
    date: '2026-11-15',
    time: '12:00',
    time12: '12:00 PM',
    offsetMinutes: 0,
    offsetLabel: 'UTC+00:00',
    iana: 'Europe/London',
    display12: '12:00 PM',
  },
  prose:
    'On 2026-11-15 at 17:00 in Karachi, the local time in London is 12:00 PM (UTC+00:00) on the same calendar day.',
} as const;

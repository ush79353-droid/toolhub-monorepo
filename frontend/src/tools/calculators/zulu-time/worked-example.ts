/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zulu noon to New York in January',
  inputs: {
    date: '2026-01-15',
    time: '12:00',
    iana: 'America/New_York',
  },
  outputs: {
    zuluTime: '12:00',
    localTime: '07:00',
    localDate: '2026-01-15',
    localTime12: '7:00 AM',
    offsetMinutes: -300,
    offsetLabel: 'UTC−05:00',
    abbreviation: 'EST',
    dstActive: false,
    status: 'unique' as const,
    dayDelta: 0,
  },
  prose:
    'Zulu 12:00 on 2026-01-15 is 07:00 EST (UTC−05:00) on the same calendar date in America/New_York.',
} as const;
/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 calendar days after a start date',
  inputs: {
    startIso: '2026-11-30',
    duration: 30,
    unit: 'days' as const,
    dayType: 'calendar' as const,
    direction: 'after' as const,
    includeStart: false,
    weekendDays: [0, 6] as const,
    holidays: [] as const,
    adjustment: 'none' as const,
    todayIso: '2026-11-30',
  },
  outputs: {
    resultDateIso: '2026-12-30',
    resultDateDisplay: 'Wednesday, December 30, 2026',
    calendarDays: 30,
    countdownDays: 30,
    status: 'upcoming',
  },
  prose:
    'Starting 2026-11-30 and counting 30 calendar days after (excluding the start) lands on Wednesday, December 30, 2026.',
} as const;

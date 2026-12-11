/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Conception from due date October 8, 2026',
  inputs: {
    dueDate: '2026-10-08',
    lmpDate: '',
    cycleDays: '28',
    lastEdited: 'dueDate' as const,
    asOfDate: '2026-01-15',
  },
  outputs: {
    conceptionIso: '2026-01-15',
    dueDateIso: '2026-10-08',
    gestationalAgeDays: 14,
    gestationalWeeks: 2,
    gestationalDaysRemainder: 0,
    formattedConception: 'Thursday, January 15, 2026',
    formattedGestationalAge: '2 wks · 0 days',
  },
  prose:
    'With a due date of October 8, 2026, the estimated conception date is January 15, 2026 (EDD − 266 days), which is 2 weeks and 0 days gestational age as of that day.',
} as const;

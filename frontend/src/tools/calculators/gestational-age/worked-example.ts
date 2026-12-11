/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gestational age seven days before the due date',
  inputs: {
    dueDate: '2026-07-01',
    currentDate: '2026-06-24',
    gaDisplayUnit: 'weeksDays' as const,
  },
  outputs: {
    gestationalAgeDays: 273,
    weeks: 39,
    daysRemainder: 0,
    formattedGestationalAge: '39 wks · 0 days',
  },
  prose:
    'With a due date of July 1, 2026 and a current date of June 24, 2026, gestational age is 273 days (39 wks · 0 days).',
} as const;

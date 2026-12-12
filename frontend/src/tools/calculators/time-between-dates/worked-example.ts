/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Jan 1–5 2026 exclusive calendar days',
  inputs: {
    fromIso: '2026-01-01',
    toIso: '2026-01-05',
    includeEndDate: false,
    unit: 'days' as const,
    workingUnit: 'days' as const,
    workingDays: [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
    ] as const,
    excludeWeekends: true,
    excludeHolidays: false,
    holidays: [] as const,
    customExcludedDates: [] as const,
  },
  outputs: {
    totalDays: 4,
    exclusiveDays: 4,
    inclusiveDays: 5,
    primaryLabel: '4 days',
    totalHours: 96,
    totalMinutes: 5760,
    totalSeconds: 345600,
    workingDaysCount: 2,
    workingResultLabel: '2 working days',
  },
  prose:
    'From January 1 to January 5, 2026 (end date excluded) is 4 calendar days (96 hours); with weekends excluded that span covers 2 working days.',
} as const;

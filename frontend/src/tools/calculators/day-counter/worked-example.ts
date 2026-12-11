/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weeks between January 1 and January 18, 2026',
  inputs: {
    fromIso: '2026-01-01',
    toIso: '2026-01-18',
    includeEndDate: false,
    unit: 'weeks' as const,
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
    totalDays: 17,
    completedWeeks: 2,
    remainingDays: 3,
    workingDaysCount: 12,
    weekendDays: 5,
    resultValue: 2,
    resultLabel: '2 weeks + 3 days',
    primaryLabel: '2 weeks + 3 days',
    fromDateLabel: 'January 1, 2026',
    toDateLabel: 'January 18, 2026',
  },
  prose:
    'From January 1, 2026 to January 18, 2026 (end date excluded) is 17 calendar days, or 2 weeks + 3 days, with 12 working days when weekends are excluded.',
} as const;

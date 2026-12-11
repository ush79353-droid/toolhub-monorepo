/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Born 2000-01-15 as of 2026-12-03',
  inputs: {
    birthIso: '2000-01-15',
    referenceIso: '2026-12-03',
    outputUnit: 'years-months-days' as const,
    includeTime: false,
  },
  outputs: {
    years: 26,
    months: 10,
    days: 18,
    totalMonths: 322,
    totalWeeks: 1402,
    weekRemainderDays: 5,
    totalDays: 9819,
    totalHours: 235656,
    totalMinutes: 14139360,
    totalSeconds: 848361600,
    primaryLabel: '26 years, 10 months, 18 days',
    birthDateLabel: 'January 15, 2000',
    referenceDateLabel: 'December 3, 2026',
    weekdayOfBirth: 'Saturday',
    nextBirthdayIso: '2027-01-15',
    nextBirthdayLabel: 'January 15, 2027',
    nextBirthdayWeekday: 'Friday',
    daysUntilNextBirthday: 43,
    monthsUntilNextBirthday: 1,
    daysPartUntilNextBirthday: 12,
    countdownLabel: '1 month, 12 days',
    ageTurning: 27,
    isBirthdayToday: false,
  },
  prose:
    'Someone born January 15, 2000 is 26 years, 10 months, 18 days old on December 3, 2026, with the next birthday on January 15, 2027.',
} as const;

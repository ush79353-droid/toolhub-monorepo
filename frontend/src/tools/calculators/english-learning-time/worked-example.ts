/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'A1 to B2 at 6 hours per week (typical profile)',
  inputs: {
    lessonDuration: 1.5,
    lessonUnit: 'hours' as const,
    lessonsPerWeek: 4,
    selfHoursPerDay: 0.5,
    selfDaysPerWeek: 5,
    conversationHours: 1,
    practiceHours: 1,
    includeSelf: false,
    hourProfile: 'typical' as const,
    currentLevel: 'A1' as const,
    targetLevel: 'B2' as const,
    progressPercent: 0,
    startDate: '2026-11-30',
    breakWeeksPerYear: 4,
    vacationWeeks: 0,
    missedWeeks: 0,
    includeBreaks: false,
    targetDate: null,
    studyDaysPerWeek: 6,
    lightHours: 3,
    regularHours: 6,
    intensiveHours: 12,
    veryIntensiveHours: 20,
  },
  outputs: {
    totalWeeklyHours: 6,
    remainingHours: 455,
    weeksExact: 75.8333,
    weeksCeil: 76,
    monthsApprox: 17.45,
    completionDate: '2028-05-14',
  },
  prose:
    'Studying 6 hours per week from A1 toward B2 on the typical hour profile leaves about 455 hours remaining, or roughly 76 weeks (ceil), with an estimated completion date of 2028-05-14 from a 2026-11-30 start.',
} as const;

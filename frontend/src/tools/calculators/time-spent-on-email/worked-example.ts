/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '60 emails/day with replies and checks',
  inputs: {
    emailsReceived: 60,
    percentRead: 100,
    checks: 15,
    readValue: 45,
    readUnit: 'seconds' as const,
    replies: 20,
    replyValue: 3,
    replyUnit: 'minutes' as const,
    newEmails: 10,
    newEmailValue: 4,
    newEmailUnit: 'minutes' as const,
    checkOverheadValue: 20,
    checkOverheadUnit: 'seconds' as const,
    workDays: 5,
    workWeeks: 48,
    workHoursPerDay: 8,
    currentAge: null,
    retirementAge: null,
    emailStartAge: null,
    lifeExpectancy: null,
    savingsMode: 'percent' as const,
    savingsValue: 20,
    includeSavings: true,
    hourlyRate: 25,
    currency: 'USD' as const,
    pagesPerHour: null,
    bookPages: null,
    exerciseMinutes: null,
    courseHours: null,
    movieMinutes: null,
    scenario: null,
  },
  outputs: {
    dailyMinutes: 150,
    dailyHours: 2.5,
    weeklyHours: 12.5,
    annualHours: 600,
    equivalentWorkdays: 75,
    workdayPercent: 31.25,
    savingsDailyMinutes: 30,
    savingsAnnualHours: 120,
    annualEmailValue: 15000,
    explanation:
      'About 2 hours 30 minutes on email per working day (31.25% of a 8-hour day).',
  },
  prose:
    'With 60 emails read, 20 replies, 10 new messages, and 15 checks, email takes about 150 minutes per day (12.5 hours/week, 600 hours/year).',
} as const;

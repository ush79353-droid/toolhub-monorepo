/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Estimate date of birth from age',
  inputs: {
    mode: 'ageToBirthday' as const,
    years: '25',
    months: '6',
    days: '15',
    referenceDate: '2026-12-07',
    dateOfBirth: '',
    countHoursMinutes: false,
    birthTime: '',
    referenceTime: '',
  },
  outputs: {
    mode: 'ageToBirthday' as const,
    dateOfBirthIso: '2001-05-22',
    dateOfBirthLabel: 'May 22, 2001',
    dateOfBirthWeekday: 'Tuesday',
    referenceDateIso: '2026-12-07',
    referenceDateLabel: 'December 7, 2026',
    age: {
      years: 25,
      months: 6,
      days: 15,
      hours: null,
      minutes: null,
    },
    ageLabel: '25 years, 6 months, 15 days',
    totalDays: 9330,
    totalWeeks: 1332,
    weekRemainderDays: 6,
    totalMonths: 306,
    nextBirthdayIso: '2027-05-22',
    nextBirthdayLabel: 'May 22, 2027',
    nextBirthdayWeekday: 'Saturday',
    daysUntilBirthday: 166,
    primaryLabel: 'Your Estimated Date of Birth',
    primaryValue: 'May 22, 2001',
  },
  prose:
    'Someone who is 25 years, 6 months, and 15 days old on December 7, 2026 has an estimated date of birth of May 22, 2001.',
} as const;

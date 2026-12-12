/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '60% reduction of 3h daily usage',
  inputs: {
    mode: 'personal' as const,
    dailyHours: 3,
    daysPerWeek: 7,
    reductionPercent: 60,
    periodKind: 'year' as const,
    customDays: 365,
    workingHoursPerDay: 8,
    platforms: [
      { name: 'TikTok', dailyHours: 1.5 },
      { name: 'Instagram', dailyHours: 1 },
      { name: 'YouTube', dailyHours: 0.5 },
    ],
    showValuation: true,
    hourlyValue: 15,
    reallocationPercent: 50,
    currency: 'USD' as const,
    groupSize: 1,
  },
  outputs: {
    annualHours: 1095,
    recoverableAnnualHours: 657,
    equivalentDays: 27.375,
    equivalentWorkdays: 82.125,
    valuedHours: 328.5,
    hypotheticalTimeValue: 4927.5,
  },
  prose:
    'Reducing 3 hours of daily social media (7 days/week) by 60% frees about 657 hours over a 365-day year—roughly 27.375 days or 82.125 workdays—with a hypothetical time value of $4,927.50 when half those hours are valued at $15/hour.',
} as const;

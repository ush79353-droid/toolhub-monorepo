/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Matched 7.5-hour nights, zero weekly debt',
  inputs: {
    dayHours: {
      monday: 7.5,
      tuesday: 7.5,
      wednesday: 7.5,
      thursday: 7.5,
      friday: 7.5,
      saturday: 7.5,
      sunday: 7.5,
    },
    desiredHoursPerNight: 7.5,
    helperHours: null as null,
  },
  outputs: {
    averageHoursPerDay: 7.5,
    weeklyActualHours: 52.5,
    weeklyRequiredHours: 52.5,
    sleepDebtHours: 0,
    isSurplus: false,
  },
  prose:
    'Sleeping 7.5 hours each night against a 7.5-hour target yields 52.5 hours actual and required for the week, so sleep debt is 0 hours.',
} as const;

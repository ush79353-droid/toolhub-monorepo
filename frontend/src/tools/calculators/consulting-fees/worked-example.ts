/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100000 target income with 200 billable days',
  inputs: {
    workingHoursPerDay: 8,
    weekdaysPerYear: 261,
    holidayDays: 10,
    sickDays: 5,
    nonClientDays: 46,
    advertising: 0,
    equipment: 0,
    training: 0,
    memberships: 0,
    insurance: 0,
    healthcare: 0,
    officeExpenses: 0,
    officeRent: 20000,
    supplies: 0,
    professionalFees: 0,
    targetIncome: 100000,
    currency: 'PKR',
  },
  outputs: {
    currency: 'PKR',
    billableDays: 200,
    annualOperatingCosts: 20000,
    requiredAnnualRevenue: 120000,
    dailyBillableRate: 600,
    hourlyRate: 75,
    averageProjectValue: null,
  },
  prose:
    'With a 100000 target income, 20000 office rent, and 200 billable days (261 weekdays minus 10 holidays, 5 sick days, and 46 non-client days), the required daily billable rate is 600 and the hourly rate is 75.',
} as const;

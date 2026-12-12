/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 regular hours and 4 overtime on a 12-hour shift',
  inputs: {
    hourlyWage: 20,
    overtimeHourlyWage: 30,
    regularHours: 8,
    currency: 'PKR',
  },
  outputs: {
    regularHours: 8,
    overtimeHours: 4,
    payPerDay: 280,
    averageHourlyPay: 23.33,
    payPerWeek: 1400,
    payPerMonth: 6160,
    payPerYear: 72800,
  },
  prose:
    'At ₨20/hr regular and ₨30/hr overtime with 8 regular hours, pay is ₨280 per day (₨23.33/hr average) and ₨72,800 per year.',
} as const;
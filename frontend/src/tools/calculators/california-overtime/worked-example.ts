/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly pay with weekly overtime at 1.5×',
  inputs: {
    regularPay: 25,
    regularPayUnit: 'hour' as const,
    regularWorkHours: 40,
    regularWorkPeriod: 'week' as const,
    overtimeMultiplier: 1.5,
    overtimeHours: 10,
    overtimeHoursPeriod: 'week' as const,
  },
  outputs: {
    hourlyRate: 25,
    weeklyHours: 40,
    monthlyRegularPay: 4333.333333333333,
    overtimeHourlyRate: 37.5,
    overtimeHoursPerMonth: 43.33333333333333,
    monthlyOvertimePay: 1624.9999999999998,
    monthlyTotalPay: 5958.333333333333,
  },
  prose:
    'At $25/hour for 40 hours/week with 10 overtime hours/week at 1.5×, monthly regular pay is 4333.333333333333 and total monthly pay is 5958.333333333333.',
} as const;

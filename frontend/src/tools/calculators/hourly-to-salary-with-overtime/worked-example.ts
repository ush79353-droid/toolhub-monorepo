/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly pay with monthly overtime',
  inputs: {
    hourlyRegularRate: 500,
    weeklyRegularHours: 40,
    overtimeMultiplier: 1.5,
    monthlyOvertimeHours: 20,
  },
  outputs: {
    hourlyOvertimeRate: 750,
    monthlyRegularPay: 86666.66666666666,
    monthlyOvertimePay: 15000,
    monthlyTotalPay: 101666.66666666666,
  },
  prose:
    'At 500 regular hourly for 40 hours/week with 1.5× overtime on 20 monthly overtime hours, overtime rate is 750, monthly regular pay is 86,666.66666666666, overtime pay is 15,000, and total monthly pay is 101,666.66666666666.',
} as const;

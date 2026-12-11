/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NY overtime at $25/hr with 10 monthly OT hours',
  inputs: {
    hourlyRegularRate: 25,
    weeklyRegularHours: 40,
    overtimeMultiplier: 1.5,
    monthlyOvertimeHours: 10,
  },
  outputs: {
    hourlyOvertimeRate: 37.5,
    monthlyRegularPay: 4333.333333333333,
    monthlyOvertimePay: 375,
    monthlyTotalPay: 4708.333333333333,
  },
  prose:
    'At $25/hr for 40 regular hours/week with a 1.5× overtime multiplier and 10 overtime hours in the month, overtime pays $37.50/hr and monthly total pay is about $4,708.33 ($4,333.33 regular + $375 OT).',
} as const;

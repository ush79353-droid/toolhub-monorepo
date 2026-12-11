/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weekly 40 hours plus monthly OT',
  inputs: {
    hourlyRegularRate: 20,
    weeklyRegularHours: 40,
    overtimeMultiplier: 1.5,
    monthlyOvertimeHours: 10,
  },
  outputs: {
    hourlyOvertimeRate: 30,
    monthlyRegularPay: 3466.6666666666665,
    monthlyOvertimePay: 300,
    monthlyTotalPay: 3766.6666666666665,
  },
  prose:
    'At $20/hr for 40 regular hours/week with a 1.5× OT multiplier and 10 monthly OT hours, OT is $30/hr, regular monthly pay is 3466.6666666666665, OT pay is 300, and total monthly pay is 3766.6666666666665.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly pay with overtime',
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
    'At $20/hour for 40 hours/week plus 10 overtime hours/month at 1.5×, monthly total pay is about $3,766.67 ($3,466.67 regular + $300 overtime).',
} as const;

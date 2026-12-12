/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'January 2025 · $2,000/mo · 12 payable days',
  inputs: {
    year: 2025,
    month: 1,
    grossSalary: 2000,
    payPeriod: 'month' as const,
    daysWorked: 10,
    holidays: 1,
    approvedLeave: 1,
    daysOff: [0, 6] as const,
  },
  outputs: {
    calendarDaysInMonth: 31,
    scheduledWorkingDays: 23,
    payableDays: 12,
    monthlySalary: 2000,
    proratedSalary: 1043.4782608695652,
  },
  prose:
    'For January 2025 at $2,000/month with 12 payable days and 23 scheduled working days (Sun+Sat off), prorated salary is $1,043.4782608695652.',
} as const;

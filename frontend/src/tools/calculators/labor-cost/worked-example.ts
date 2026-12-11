/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly labor cost at $10/hr with 15 absent days',
  inputs: {
    weeklyHours: 40,
    payRate: 10,
    absentDays: 15,
    taxes: 3900,
    insurance: NaN,
    benefits: NaN,
    overtime: NaN,
    supplies: NaN,
    revenue: NaN,
    currency: 'PKR' as const,
  },
  options: {
    includeLaborCostPercent: false,
  },
  outputs: {
    grossHoursPerYear: 2080,
    grossPay: 20800,
    hoursNotWorked: 120,
    netHoursWorked: 1960,
    additionalAnnualCosts: 3900,
    annualPayrollLaborCost: 24700,
    hourlyLaborCost: 12.60204081632653,
    laborCostPercent: null,
    currency: 'PKR' as const,
    grossHoursPerYearDisplay: '2,080',
    grossPayDisplay: '20,800.00',
    hoursNotWorkedDisplay: '120',
    netHoursWorkedDisplay: '1,960',
    annualPayrollLaborCostDisplay: '24,700.00',
    hourlyLaborCostDisplay: '12.60',
    laborCostPercentDisplay: '',
  },
  prose:
    'At 40 weekly hours, pay rate 10, 15 absent days and 3900 taxes, annual payroll labor cost is 24,700.00 and hourly labor cost is 12.60.',
} as const;

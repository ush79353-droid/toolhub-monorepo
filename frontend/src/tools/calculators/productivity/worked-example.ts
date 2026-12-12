/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Company Alpha revenue productivity',
  inputs: {
    revenue: 500_000,
    employees: 25,
    workingHours: 4_000,
  },
  outputs: {
    revenuePerEmployee: 20_000,
    revenuePerWorkingHour: 125,
  },
  prose:
    'With revenue of 500,000, 25 employees, and 4,000 working hours, revenue per employee is 20,000 and revenue per working hour is 125.',
} as const;

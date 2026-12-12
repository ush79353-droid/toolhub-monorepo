/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Revenue per employee from total revenue',
  inputs: {
    revenue: 5000000,
    employeeCount: 25,
    currency: 'PKR' as const,
  },
  outputs: {
    revenue: 5000000,
    employeeCount: 25,
    revenuePerEmployee: 200000,
    currency: 'PKR',
    formattedRevenuePerEmployee: '200,000.00',
  },
  prose:
    'With total revenue of 5,000,000 PKR and 25 employees, revenue per employee is 200,000.00 PKR.',
} as const;

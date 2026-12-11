/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly EPF on ₹15,000 EPF salary at 12%',
  inputs: {
    basic: 15000,
    da: 0,
    employeeRate: 12,
    employerRate: 12,
    eligibleForEPS: true,
    epsWageCeiling: 15000,
    vpfRate: 0,
    currency: 'INR' as const,
  },
  outputs: {
    epfSalary: 15000,
    employeeContribution: 1800,
    employerTotalContribution: 1800,
    epsContribution: 1249.5,
    employerEPFContribution: 550.5,
    vpfContribution: 0,
    totalMonthlyEPFDeposit: 2350.5,
  },
  prose:
    'On an EPF salary of ₹15,000 at 12% employee and employer rates with EPS, the employee contributes ₹1,800 and the total monthly EPF deposit is ₹2,350.50.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Build vs buy payback for a 12-week internal build',
  inputs: {
    buyCostAnnual: 120000,
    employees: 1,
    buildTime: 12,
    buildTimeUnit: 'weeks' as const,
    salaryMonthly: 10000,
    overheadPercent: 25,
    maintenanceDaysPerMonth: 1,
    paybackUnit: 'years' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    effectiveMonthlyCost: 12500,
    costToBuild: 34615.38461538462,
    annualMaintenance: 6818.181818181819,
    annualSavings: 113181.81818181818,
    yearsToProfit: 0.30583873957367935,
    hasPayback: true,
    buildDurationMonths: 2.7692307692307696,
    paybackDisplay: '0.3058',
    effectiveMonthlyDisplay: 'PKR\u00a012,500.00',
    costToBuildDisplay: 'PKR\u00a034,615.38',
    annualMaintenanceDisplay: 'PKR\u00a06,818.18',
    annualSavingsDisplay: 'PKR\u00a0113,181.82',
  },
  prose:
    'Building with 1 employee for 12 weeks at PKR 10,000/mo (25% overhead) costs PKR 34,615.38 versus a PKR 120,000/yr service, with annual savings of PKR 113,181.82 and payback in 0.3058 years.',
} as const;

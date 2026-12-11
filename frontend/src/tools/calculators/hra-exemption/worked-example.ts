/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Delhi monthly HRA exemption under old regime',
  inputs: {
    currency: 'INR' as const,
    basicSalary: '50000',
    dearnessAllowance: '5000',
    daEligibleForRetirementBenefits: true,
    hraReceived: '20000',
    rentPaid: '18000',
    city: 'Delhi',
    taxYear: '2025-26',
    taxRegime: 'old' as const,
    frequency: 'monthly' as const,
    enablePartialYear: false,
    eligibleMonths: '12',
  },
  outputs: {
    qualifyingSalaryMonthly: 55000,
    exemptHRAMonthly: 12500,
    taxableHRAMonthly: 7500,
    annualExemptHRA: 150000,
    annualTaxableHRA: 90000,
    applicableCityPercentage: 50,
    limitingCondition: 'rent-minus-10pct' as const,
    formattedAnnualExempt: '₹150,000.00',
    formattedAnnualTaxable: '₹90,000.00',
  },
  prose:
    'With ₹50,000 basic + ₹5,000 eligible DA, ₹20,000 HRA and ₹18,000 rent in Delhi (old regime FY 2025–26), monthly exempt HRA is ₹12,500 (₹150,000 annually over 12 months).',
} as const;

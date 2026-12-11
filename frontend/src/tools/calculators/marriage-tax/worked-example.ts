/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Marriage tax with two single earners',
  inputs: {
    spouse1: {
      salaryBusiness: 65000,
      interestDividends: 0,
      rentalPassive: 0,
      shortTermGain: 0,
      longTermGain: 0,
      qualifiedDividends: 0,
      retirementSavings: 10000,
      fileStatus: 'single' as const,
      dependents: 0,
      useStandardDeduction: true,
      stateCityTaxRatePercent: 5,
      selfEmployed: false,
    },
    spouse2: {
      salaryBusiness: 45000,
      interestDividends: 0,
      rentalPassive: 0,
      shortTermGain: 0,
      longTermGain: 0,
      qualifiedDividends: 0,
      retirementSavings: 6000,
      fileStatus: 'single' as const,
      dependents: 0,
      useStandardDeduction: true,
      stateCityTaxRatePercent: 5,
      selfEmployed: false,
    },
  },
  outputs: {
    before: {
      agi: 94000,
      taxableIncome: 61800,
      federalTax: 6920,
      seTax: 0,
      stateTax: 5500,
      totalTax: 12420,
    },
    after: {
      agi: 94000,
      taxableIncome: 61800,
      federalTax: 6920,
      seTax: 0,
      stateTax: 5500,
      totalTax: 12420,
    },
    difference: 0,
  },
  prose:
    'Two single filers with salaries of 65,000 and 45,000 (retirement savings 10,000 and 6,000) have combined total tax of 12,420 both before and after marrying, so the marriage tax difference is 0.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 40 to 67 US female with savings and Social Security',
  inputs: {
    sex: 'female' as const,
    country: 'US' as const,
    currentAge: 40,
    retirementAge: 67,
    lifeExpectancy: 81.4,
    annualSavings: 6000,
    alreadySaved: 50_000,
    annualReturnPercent: 7,
    governmentPensionAnnual: 23064,
    costOfLivingAnnual: 48000,
  },
  outputs: {
    yearsToRetirement: 27,
    yearsInRetirement: 14.4,
    totalSavingsAtRetirement: 757596.3211704101,
    incomeFromSavingsAnnual: 85186.39742248332,
    totalRetirementIncomeAnnual: 108250.39742248332,
    budgetCoveragePercent: 225.52166129684025,
    moneyLeftAnnual: 60250.39742248332,
    alreadyRetired: false,
    insufficientFunds: false,
  },
  prose:
    'At age 40 planning to retire at 67 (life expectancy 81.4) with $50,000 saved, $6,000/year savings, 7% return, and $23,064/year pension against $48,000 cost of living, projected nest egg is about $757,596 and total retirement income about $108,250/year (≈226% budget coverage).',
} as const;

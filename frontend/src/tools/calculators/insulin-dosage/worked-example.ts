/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Meal carbs plus correction bolus',
  inputs: {
    knowTotalDailyDose: false,
    totalDailyDose: '',
    carbsGrams: '60',
    carbRatio: '15',
    currentGlucose: '200',
    targetGlucose: '100',
    sensitivity: '50',
    glucoseUnit: 'mg/dL' as const,
  },
  outputs: {
    carbCoverageUnits: 4,
    correctionUnits: 2,
    totalUnits: 6,
    formattedCarbCoverage: '4',
    formattedCorrection: '2',
    formattedTotal: '6',
  },
  prose:
    'With 60 g carbs at an ICR of 15 and glucose 200 mg/dL versus a 100 mg/dL target (ISF 50), carb coverage is 4 units, correction is 2 units, and the total is 6 units.',
} as const;

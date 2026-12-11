/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Educational full-replacement estimate for adult female',
  inputs: {
    sex: 'female' as const,
    ageBand: '15_50' as const,
    weightText: '60',
    heightText: '165',
    ft4: 'low' as const,
    heartDisease: 'no' as const,
  },
  outputs: {
    outcome: 'approved_estimate_available',
    doseMcgPerDay: 91,
    dosingWeightKg: 56.90944881889762,
  },
  prose:
    'For a female age 15–50 weighing 60 kg at 165 cm height with low FT4 and no heart disease, the educational teaching estimate is about 91 mcg/day using dosing weight 56.90944881889762 kg.',
} as const;

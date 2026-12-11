/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15 kg dog Metacam oral solution 0.5 mg/mL',
  inputs: {
    weightKg: 15,
    form: 'solution' as const,
    solutionStrength: 0.5 as const,
  },
  outputs: {
    kind: 'solution' as const,
    weightKg: 15,
    firstDayMg: 3,
    maintenanceMg: 1.5,
    strengthMgPerMl: 0.5,
    firstDayMl: 6,
    maintenanceMl: 3,
    interpretation:
      'Day 1 ≈ 3 mg (6 mL); then ≈ 1.5 mg (3 mL) of 0.5 mg/mL solution.',
  },
  prose:
    'For a 15 kg dog on 0.5 mg/mL Metacam solution, day 1 is about 3 mg (6 mL), then about 1.5 mg (3 mL) for maintenance.',
} as const;

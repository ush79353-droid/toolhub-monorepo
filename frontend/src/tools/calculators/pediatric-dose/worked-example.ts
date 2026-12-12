/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'mg/kg/day liquid volume bid',
  inputs: {
    doseMg: 10,
    basis: 'perKgDay' as const,
    weightKg: 10,
    frequency: 'bid' as const,
    concentrationMgPerMl: 24,
    doseMassUnit: 'mg' as const,
  },
  outputs: {
    mlPerDose: 2.0833333333333335,
    mlPerDay: 4.166666666666667,
    formattedMlPerDose: '2.083',
    formattedMlPerDay: '4.167',
    dosesPerDay: 2,
  },
  prose:
    'At 10 mg/kg/day for a 10 kg child on bid dosing with a 120 mg/5 mL (24 mg/mL) liquid, each dose is 2.083 mL and the daily volume is 4.167 mL.',
} as const;

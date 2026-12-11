/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg child general oral amoxicillin',
  inputs: {
    ageMonths: 24,
    weightKg: 10,
    strength: 125,
    indication: 'general',
    route: 'oral',
    clinicianRequirement: null,
    clinicianDoseMg: null,
    mode: 'suggest',
    doseUnit: 'mg',
  },
  outputs: {
    requirementMgPerKg: 15,
    doseMg: 150,
    doseMl: 6,
    cappedToMax: false,
    maxDoseMg: 500,
    dosesPerDay: 3,
    formattedDoseMg: '150',
    formattedDoseMl: '6',
  },
  prose:
    'For a 10 kg child on general oral amoxicillin at 125 mg/5 mL and 15 mg/kg/dose, the suggested dose is 150 mg (6 mL) three times daily.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg patient, 15 mg/kg/day once daily',
  inputs: {
    weight: '10',
    weightUnit: 'kg' as const,
    dosagePerKg: '15',
    dosageMassUnit: 'mg' as const,
    dosageBasis: 'per_day' as const,
    frequencyId: 'once_daily' as const,
    liquidOpen: true,
    concentration: '25',
    concentrationUnit: 'mg/mL' as const,
  },
  outputs: {
    weightKg: 10,
    dosagePerKg: 15,
    dosageMassUnit: 'mg',
    dosageBasis: 'per_day',
    dosesPerDay: 1,
    frequencyLabel: 'Once per day',
    dosePerAdmin: 150,
    dosePerDay: 150,
    formattedDosePerAdmin: '150 mg',
    formattedDosePerDay: '150 mg',
    liquidMl: 6,
    formattedLiquidMl: '6 mL',
    liquidNote:
      'Liquid volume per administration = dose (150 mg) ÷ concentration.',
    explanation:
      'Dosage rate is per kilogram per day; divided by frequency for each administration. Weight 10 kg × 15 mg/kg.',
  },
  prose:
    'For a 10 kg patient ordered 15 mg/kg per day once daily at 25 mg/mL, each dose is 150 mg (6 mL).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Daily calories for a neutered adult cat',
  inputs: {
    weightKg: 5,
    conditionId: 'neutered_adult' as const,
  },
  outputs: {
    restingEnergyKcal: 234.06,
    maintenanceEnergyKcal: 374.49,
    coefficient: 1.6,
    conditionLabel: 'Neutered adult',
    interpretation:
      'RER 234.1 kcal × 1.6 (Neutered adult) → MER 374.5 kcal/day.',
  },
  prose:
    'A 5 kg neutered adult cat has RER 234.06 kcal and MER 374.49 kcal/day (coefficient 1.6).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult ponderal index 80 kg at 200 cm',
  inputs: {
    mode: 'adult' as const,
    heightText: '200',
    heightUnit: 'cm' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
  },
  outputs: {
    heightMeters: 2,
    weightKg: 80,
    index: 10,
    formattedIndex: '10',
    unitLabel: 'kg/m³',
  },
  prose:
    'An adult weighing 80 kg at 200 cm has a ponderal index of 10 kg/m³.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult 70 kg, 1680 mL urine in 24 h',
  inputs: {
    ageGroup: 'adult' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    timeText: '24',
    timeUnit: 'hrs' as const,
    urineText: '1680',
    urineUnit: 'mL' as const,
    intakeText: '',
    intakeUnit: 'mL' as const,
  },
  outputs: {
    rateMlKgHr: 1,
    urineMl: 1680,
    weightKg: 70,
    timeHours: 24,
  },
  prose:
    '1680 mL of urine over 24 hours in a 70 kg adult gives a urine output rate of 1 mL/kg/h.',
} as const;
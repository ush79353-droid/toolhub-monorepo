/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Centimeters to meters',
  inputs: {
    source: 'cm' as const,
    value: 250,
    otherUnit: 'in' as const,
  },
  outputs: {
    source: 'cm',
    centimeters: 250,
    meters: 2.5,
    other: 98.4251968503937,
    otherUnit: 'in',
    explanation: '250 cm ÷ 100 = 2.5 m',
  },
  prose:
    '250 cm equals 2.5 m (about 98.425197 in).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100,000 cm to kilometers',
  inputs: {
    source: 'cm' as const,
    value: 100000,
  },
  outputs: {
    centimeters: 100000,
    kilometers: 1,
    values: {
      cm: 100000,
      km: 1,
      mm: 1000000,
      dm: 10000,
      m: 1000,
      in: 39370.078740157485,
      ft: 3280.839895013123,
      yd: 1093.6132983377079,
      mi: 0.621371192237334,
    },
    explanation: '100000 cm ÷ 100000 = 1 km',
  },
  prose:
    '100,000 cm equals 1 km (also 1,000 m).',
} as const;

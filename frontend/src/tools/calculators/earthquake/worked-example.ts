/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Radiated seismic energy at magnitude 6.0',
  inputs: {
    magnitude: 6,
    energyUnit: 'J' as const,
  },
  outputs: {
    magnitude: 6,
    energyJoules: 63095734448019.43,
    energyInSelectedUnit: 63095734448019.43,
    energyUnit: 'J',
    energyFormatted: '6.3096e+13 J',
  },
  prose:
    'A magnitude 6.0 earthquake radiates about 6.3096e+13 J of seismic energy (empirical log₁₀(E) = 1.5M + 4.8).',
} as const;

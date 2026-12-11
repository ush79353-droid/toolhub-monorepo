/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DLI from 9 hours at 1500 PPFD',
  inputs: {
    lightHours: 9,
    ppfd: 1500,
  },
  outputs: {
    lightHours: 9,
    ppfd: 1500,
    dli: 48.6,
    interpretation:
      'DLI ≈ 48.6 mol/m²/day at 1500 µmol/s·m² for 9 h.',
  },
  prose:
    'At a constant PPFD of 1500 µmol/s·m² for 9 light hours, daily light integral is 48.6 mol/m²/day.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Katch–McArdle BMR from known lean body mass',
  inputs: {
    lbmMode: 'known_lbm' as const,
    leanMassText: '50',
    leanMassUnit: 'kg' as const,
  },
  outputs: {
    lbmKg: 50,
    lbmDisplay: '50',
    bmrKcalPerDay: 1450,
    bmrDisplay: '1,450',
  },
  prose:
    'With lean body mass of 50 kg, the Katch–McArdle basal metabolic rate is 1,450 kcal/day.',
} as const;

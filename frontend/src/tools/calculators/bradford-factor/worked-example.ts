/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Four absence spells totaling 12 days',
  inputs: {
    spells: 4,
    daysAbsent: 12,
  },
  outputs: {
    bradfordFactor: 192,
    factorDisplay: '192',
  },
  prose:
    'With 4 absence spells and 12 days absent, the Bradford factor is B = 4 × 4 × 12 = 192.',
} as const;

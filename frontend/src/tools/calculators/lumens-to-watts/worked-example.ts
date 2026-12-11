/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lumens to watts at 100 lm/W',
  inputs: {
    lumens: 1000,
    efficacy: 100,
  },
  outputs: {
    watts: 10,
  },
  prose:
    'At 100 lm/W efficacy, 1000 lumens requires 10 watts.',
} as const;

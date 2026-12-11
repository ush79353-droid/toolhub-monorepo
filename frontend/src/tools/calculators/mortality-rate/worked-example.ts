/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Crude mortality rate per 100,000',
  inputs: {
    mode: 'crude' as const,
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000' as const,
  },
  outputs: {
    mode: 'crude',
    value: 100,
    unitLabel: 'per 100,000 population',
    unavailableReason: null,
    formulaNote: '(deaths / population) × 100,000',
  },
  prose:
    'With 10 deaths in a population of 10,000, the crude mortality rate is 100 per 100,000 population.',
} as const;

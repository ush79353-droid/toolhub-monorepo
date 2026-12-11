/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 mg dose with 60-minute half-life',
  inputs: {
    halfLifeText: '60',
    halfLifeUnit: 'min' as const,
    dosageText: '100',
    dosageUnit: 'mg' as const,
  },
  outputs: {
    cycle0Remaining: 100,
    cycle1Remaining: 50,
    cycle2Remaining: 25,
    cycle2Fraction: 0.25,
    cycle2Elapsed: 120,
    cycle5Remaining: 3.125,
  },
  prose:
    'A 100 mg dose with a 60-minute half-life falls to 50 mg after one half-life and 25 mg (25%) after two half-lives (120 min), leaving 3.125 mg after five half-lives.',
} as const;

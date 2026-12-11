/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Affenpinscher BMI within healthy range',
  inputs: {
    breedId: 'affenpinscher',
    heightCm: 25,
    weightKg: 3,
  },
  outputs: {
    bmi: 0.6773,
    breedName: 'Affenpinscher',
    rangeLow: 0.61,
    rangeHigh: 1.12,
    status: 'healthy',
    statusLabel: 'Within healthy range',
    interpretation:
      'Affenpinscher BMI 0.6773 — Within healthy range (chart 0.61–1.12).',
  },
  prose:
    'An Affenpinscher weighing 3 kg at 25 cm height has a BMI of 0.6773, within the healthy chart range of 0.61–1.12.',
} as const;

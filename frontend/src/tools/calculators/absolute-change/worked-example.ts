/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive absolute change',
  inputs: {
    initial: 100,
    final: 150,
  },
  outputs: {
    change: 50,
    magnitude: 50,
    direction: 'Increase',
    signedLabel: '+50',
    primaryResult: 'Absolute change: +50',
  },
  prose:
    'When a value moves from 100 to 150, the absolute change is +50 (an increase of 50).',
} as const;

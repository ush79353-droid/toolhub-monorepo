/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US liquid gallon in related volume units',
  inputs: {
    liters: 3.785411784,
    units: [
      'usLiquidGal',
      'L',
      'm3',
      'ft3',
      'usQt',
      'usPt',
      'usFlOz',
      'usCup',
    ] as const,
  },
  outputs: {
    liters: 3.785411784,
    values: [
      1,
      3.785411784,
      0.0037854117839999997,
      0.13368055555555555,
      4,
      8,
      128,
      16,
    ],
    units: [
      'usLiquidGal',
      'L',
      'm3',
      'ft3',
      'usQt',
      'usPt',
      'usFlOz',
      'usCup',
    ],
  },
  prose:
    '1 US liquid gallon equals 3.785411784 L, about 0.003785411784 m³, about 0.133680555556 ft³, 4 US quarts, 8 US pints, 128 US fl oz, and 16 US cups.',
} as const;

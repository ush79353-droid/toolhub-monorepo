/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One US liquid gallon across default fields',
  inputs: {
    liters: 3.785411784,
    units: [
      'mL',
      'L',
      'usLiquidGal',
      'usQt',
      'usPt',
      'usCup',
      'usFlOz',
      'usTbsp',
      'usTsp',
    ] as const,
  },
  outputs: {
    liters: 3.785411784,
    usLiquidGal: 1,
    usQt: 4,
    usFlOz: 128,
    mL: 3785.411784,
  },
  prose:
    'One US liquid gallon equals 3.785411784 L — shown as 3785.411784 mL, 4 quarts, 128 fluid ounces, and 1 gallon in the default row.',
} as const;
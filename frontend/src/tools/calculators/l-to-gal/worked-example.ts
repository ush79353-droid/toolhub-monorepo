/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 7 liters to US gallons',
  inputs: {
    source: 'liters' as const,
    liters: 7,
    gallons: null,
    other: null,
    gallonKind: 'usGal' as const,
    otherUnit: 'usFlOz' as const,
  },
  outputs: {
    source: 'liters' as const,
    liters: 7,
    gallons: 1.849204366507039,
    other: 236.698158912901,
    gallonKind: 'usGal' as const,
    otherUnit: 'usFlOz' as const,
    explanation: '7 L ÷ 3.785411784 = 1.849204366507 US gal',
  },
  prose:
    'Converting 7 liters gives 1.849204366507039 US gallons (7 L ÷ 3.785411784 = 1.849204366507 US gal).',
} as const;

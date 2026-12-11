/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '231 cubic inches to US gallons',
  inputs: {
    source: 'cubicInches' as const,
    cubicInches: 231,
    gallons: null,
    other: null,
    gallonKind: 'usGal' as const,
    otherUnit: 'L' as const,
  },
  outputs: {
    cubicInches: 231,
    gallons: 1,
    liters: 3.785411784,
    explanation: '231 in³ → 1 US gal · 3.785411784 L',
  },
  prose:
    '231 cubic inches equals 1 US gallon (3.785411784 liters).',
} as const;

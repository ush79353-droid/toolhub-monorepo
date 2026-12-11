/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 250 ares to hectares',
  inputs: {
    source: 'ares' as const,
    ares: 250,
    hectares: null,
  },
  outputs: {
    source: 'ares' as const,
    ares: 250,
    hectares: 2.5,
    squareMeters: 25000,
    explanation: '250 a ÷ 100 = 2.5 ha',
  },
  prose:
    '250 ares equal 2.5 hectares (25,000 m²), since 250 a ÷ 100 = 2.5 ha.',
} as const;

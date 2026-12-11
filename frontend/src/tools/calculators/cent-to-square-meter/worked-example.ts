/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 cents to square meters',
  inputs: {
    source: 'cent' as const,
    cent: 10,
    m2: null,
    ft2: null,
  },
  outputs: {
    source: 'cent',
    cent: 10,
    m2: 404.68564224,
    ft2: 4356,
    explanation: '10 cent × 40.468564224 = 404.68564224 m²',
  },
  prose:
    '10 cents equal 404.68564224 m² (4,356 ft²).',
} as const;

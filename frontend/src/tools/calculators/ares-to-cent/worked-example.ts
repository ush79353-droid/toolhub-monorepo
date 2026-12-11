/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 5 ares to cents',
  inputs: {
    source: 'ares' as const,
    ares: 5,
    cents: null,
  },
  outputs: {
    source: 'ares' as const,
    ares: 5,
    cents: 12.355269073358269,
    explanation: '5 a ÷ 0.40468564224 ≈ 12.355269073358 cent',
  },
  prose:
    '5 ares convert to about 12.355269073358269 cents (5 a ÷ 0.40468564224).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 25 years to decades',
  inputs: {
    value: '25',
    from: 'years' as const,
    to: 'decades' as const,
  },
  outputs: {
    decades: '2.5',
  },
  prose:
    '25 years equals 2.5 decades (decades = years ÷ 10).',
} as const;
/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1760 yards to miles',
  inputs: {
    source: 'yards' as const,
    yards: 1760,
    miles: null,
  },
  outputs: {
    source: 'yards' as const,
    yards: 1760,
    miles: 1,
    explanation: '1760 yd ÷ 1760 = 1 mi',
  },
  prose:
    '1760 yards equals 1 mile (1760 yd ÷ 1760).',
} as const;
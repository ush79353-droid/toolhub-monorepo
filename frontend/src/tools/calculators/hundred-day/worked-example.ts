/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 days after a start date (inclusive)',
  inputs: {
    startDate: '2026-01-01',
    dayCount: 100,
    direction: 'after' as const,
    includeStart: true,
  },
  outputs: {
    mode: 'offset' as const,
    resultDate: '2026-04-10',
    longDate: 'Friday, April 10, 2026',
    weekday: 'Friday',
    appliedOffset: 99,
    counting: 'inclusive' as const,
  },
  prose:
    'Counting 100 days after 2026-01-01 inclusively lands on Friday, April 10, 2026 (2026-04-10).',
} as const;

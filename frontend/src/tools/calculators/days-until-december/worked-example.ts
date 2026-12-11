/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from January 1, 2026 until next December 1',
  inputs: {
    fromIso: '2026-01-01',
  },
  outputs: {
    totalDays: 334,
    targetDateIso: '2026-12-01',
    targetYear: 2026,
    isToday: false,
    fromLabel: 'January 1, 2026',
    targetLabel: 'December 1, 2026',
    primaryLabel: 'Only 334 days until next December!',
  },
  prose:
    'From January 1, 2026 there are 334 days until next December 1 (December 1, 2026).',
} as const;

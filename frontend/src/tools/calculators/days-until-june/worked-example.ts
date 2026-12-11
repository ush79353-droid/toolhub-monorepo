/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from January 1, 2026 until next June 1',
  inputs: {
    fromIso: '2026-01-01',
  },
  outputs: {
    totalDays: 151,
    targetDateIso: '2026-06-01',
    targetYear: 2026,
    isToday: false,
    usesNextYear: false,
    fromLabel: 'January 1, 2026',
    targetLabel: 'June 1, 2026',
    primaryLabel: 'Only 151 days until June!',
  },
  prose:
    'From January 1, 2026 there are 151 days until June 1, 2026.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from September 1 to September 20, 2026',
  inputs: {
    fromIso: '2026-09-01',
    toIso: '2026-09-20',
  },
  outputs: {
    signedDays: 19,
    absoluteDays: 19,
    direction: 'future',
    fromLabel: 'September 1, 2026',
    toLabel: 'September 20, 2026',
    primaryLabel: '19 days remaining',
    directionLabel: 'Days remaining (To is after From)',
  },
  prose:
    'From September 1, 2026 to September 20, 2026 there are 19 days remaining.',
} as const;

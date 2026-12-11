/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Countdown from September 3, 2025 to September 7, 2026',
  inputs: {
    fromIso: '2025-09-03',
    toIso: '2026-09-07',
  },
  outputs: {
    totalDays: 369,
    direction: 'forward',
    primaryLabel: '369 days',
    directionLabel: 'From is before To',
  },
  prose:
    'From September 3, 2025 to September 7, 2026 there are 369 calendar days (From is before To).',
} as const;

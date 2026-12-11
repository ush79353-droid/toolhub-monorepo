/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days until Christmas from Dec 4, 2026',
  inputs: {
    fromDate: '2026-12-04',
  },
  outputs: {
    totalDays: 21,
    targetDateIso: '2026-12-25',
    targetYear: 2026,
    fromLabel: 'December 4, 2026',
    targetLabel: 'December 25, 2026',
    weekdayLabel: 'Friday',
    primaryLabel: 'Only 21 days until Christmas! 🎄🎁',
  },
  prose:
    'From December 4, 2026 there are 21 days until Christmas on Friday, December 25, 2026.',
} as const;

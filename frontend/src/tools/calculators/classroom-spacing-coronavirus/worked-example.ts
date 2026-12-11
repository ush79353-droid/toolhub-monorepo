/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8×6 m room, rectangular desks, 2 m social distance',
  inputs: {
    mode: 'rectangular' as const,
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 2,
  },
  outputs: {
    areaM2: 48,
    capacity: 12,
    rows: 4,
    desksPerRowMax: 3,
    effectiveGapSide: 1.5,
    effectiveGapFront: 1.4,
    summaryText: 'The area can fit 12 students (rectangular).',
  },
  prose:
    'An 8×6 m classroom (48 m²) with 0.6×0.5 m desks, 2 m social distance, and rectangular seating fits 12 students in 4 rows of up to 3.',
} as const;

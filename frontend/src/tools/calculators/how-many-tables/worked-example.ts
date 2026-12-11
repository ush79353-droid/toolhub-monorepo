/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular tables needed for 100 guests',
  inputs: {
    mode: 'tables-needed' as const,
    shape: 'rectangular' as const,
    length: '240',
    lengthUnit: 'cm' as const,
    width: '90',
    widthUnit: 'cm' as const,
    comfort: 'standard' as const,
    sideConfig: 'long-only' as const,
    guests: '100',
  },
  outputs: {
    seatsPerTable: 8,
    tablesNeeded: 13,
    totalSeats: 104,
    emptySeats: 4,
    guests: 100,
    occupancyPercent: 96.15,
    explanation:
      '13 rectangular tables for 100 guests (8/table → 104 seats, 4 unused).',
  },
  prose:
    'For 100 guests at 240 cm rectangular tables with standard spacing (8 seats each), you need 13 tables (104 seats, 4 unused).',
} as const;

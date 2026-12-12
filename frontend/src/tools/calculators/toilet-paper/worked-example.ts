/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4 people average usage for 14 days',
  inputs: {
    mode: 'rolls-needed' as const,
    people: '4',
    usageLevel: 'average' as const,
    daysToCalculate: '14',
    sheetsPerRoll: '200',
    rollsPerPack: '12',
  },
  outputs: {
    sheetsPerPersonPerDay: 13.333333333333334,
    estimatedSheetsRequired: 746.6666666666667,
    rollsRequired: 4,
    packsRequired: 1,
  },
  prose:
    'For 4 people at average usage over 14 days with 200-sheet rolls, you need about 747 sheets — 4 rolls (1 pack of 12).',
} as const;

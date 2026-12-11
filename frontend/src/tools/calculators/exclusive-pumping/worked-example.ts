/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Estimated daily intake for 1–3 month band',
  inputs: {
    ageBand: 'months1to3' as const,
    weightKg: 4,
    feedings: 8,
  },
  outputs: {
    estimatedDailyMl: 600,
    estimatedPerFeedMl: 75,
    estimatedDailyFlOz: 20.29,
    estimatedPerFeedFlOz: 2.54,
  },
  prose:
    'For a 4 kg baby in the 1–3 month band at 150 mL/kg/day with 8 feedings, estimated intake is 600 mL/day (20.29 fl oz) or 75 mL (2.54 fl oz) per feed.',
} as const;

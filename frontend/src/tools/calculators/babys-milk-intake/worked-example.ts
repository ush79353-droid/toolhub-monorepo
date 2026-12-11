/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Milk intake at 1–3 months, 4 kg, 8 feeds',
  inputs: {
    ageBand: 'months1to3' as const,
    weightKg: 4,
    feedings: 8,
  },
  outputs: {
    dailyMl: 600,
    perFeedMl: 75,
    rateMlPerKg: 150,
  },
  prose:
    'At the 1–3 month band, a 4 kg baby needs about 600 mL/day of milk (150 mL/kg/day), or 75 mL per feed across 8 feeds.',
} as const;

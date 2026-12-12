/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'TBV for child older than 3 months',
  inputs: {
    weightKg: 10,
    ageGroup: 'child_gt_3mo' as const,
  },
  outputs: {
    volumeMl: 750,
    mlPerKg: 75,
    ageGroupLabel: 'child (older than 3 months)',
  },
  prose:
    'A 10 kg child older than 3 months has an estimated total blood volume of 750 mL using the 75 mL/kg age-group factor.',
} as const;

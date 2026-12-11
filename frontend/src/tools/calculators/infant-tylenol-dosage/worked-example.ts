/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Infant suspension dose at 30 lb',
  inputs: {
    weightText: '30',
    weightUnit: 'lb' as const,
    productId: 'infantSuspension' as const,
  },
  outputs: {
    status: 'labeled_dose',
    doseLine: '5 mL (160 mg)',
    doseMg: 160,
    doseMl: 5,
    weightLb: 30,
  },
  prose:
    'For a 30 lb child on Infant’s Tylenol® suspension (160 mg/5 mL), the labeled dose is 5 mL (160 mg) per dose.',
} as const;

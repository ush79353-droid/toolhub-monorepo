/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Affenpinscher-weight dog standard raisins',
  inputs: {
    weightKg: 3.62873896,
    raisinSize: 'standard' as const,
  },
  outputs: {
    weightKg: 3.628739,
    raisinSize: 'standard' as const,
    raisinSizeLabel: 'Standard',
    toxicAmountKg: 0.01016,
    toxicAmountGrams: 10.1605,
    approximateRaisinCount: 10.1605,
    interpretation:
      'Toxic mass ≈ 10.16 g (~10.2 standard raisins). Any ingestion needs veterinary advice.',
  },
  prose:
    'A 3.62873896 kg dog reaches a toxic raisin mass of about 10.1605 g, roughly 10.1605 standard raisins.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog teaching dose',
  inputs: {
    weightKg: 10,
  },
  outputs: {
    doseMg: 22,
    liquidMl: 8.8,
    tablets25mg: 0.88,
    chewables12_5mg: 1.76,
  },
  prose:
    'A 10 kg dog at the 2.2 mg/kg teaching dose needs about 22 mg diphenhydramine (8.8 mL of 12.5 mg/5 mL liquid, or 0.88 of a 25 mg tablet).',
} as const;

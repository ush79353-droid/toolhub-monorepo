/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 lb cat teaching dose',
  inputs: {
    weightKg: 4.535923700100354,
  },
  outputs: {
    doseMg: 10,
    liquidMl: 4.0323,
    tablets25mg: 0.4,
    chewables12_5mg: 0.8,
  },
  prose:
    'A 10 lb (≈4.54 kg) cat at the 1 mg/lb teaching dose needs about 10 mg diphenhydramine (≈4.03 mL of 12.4 mg/5 mL liquid, or 0.4 of a 25 mg tablet).',
} as const;

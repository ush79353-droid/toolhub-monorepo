/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PALS IV/IO epinephrine for 10 kg',
  inputs: {
    weightKg: 10,
    context: 'arrestIvIo' as const,
  },
  outputs: {
    doseMg: 0.1,
    volumeMl: 1,
    capped: false,
    formattedVolumeMl: '1',
    formattedDoseMg: '0.1',
  },
  prose:
    'For a 10 kg child in cardiac arrest, IV/IO epinephrine at 0.01 mg/kg of 1:10,000 is 0.1 mg in 1 mL (uncapped).',
} as const;

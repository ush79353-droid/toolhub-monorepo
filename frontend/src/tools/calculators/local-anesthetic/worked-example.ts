/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bupivacaine plain max dose at 70 kg',
  inputs: {
    drug: 'bupivacaine' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    concentrationPercentText: '0.25',
  },
  outputs: {
    maxDoseMg: 175,
    maxDoseMl: 70,
    formattedMaxDoseMg: '175',
    formattedMaxDoseMl: '70',
  },
  prose:
    'For a 70 kg patient, plain bupivacaine at 0.25% has a maximum dose of 175 mg, which equals 70 mL.',
} as const;

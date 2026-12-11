/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hydrocodone 20 mg/day to MME',
  inputs: {
    opioidId: 'hydrocodone' as const,
    doseText: '20',
    doseUnit: 'mg' as const,
  },
  outputs: {
    doseCanonical: 20,
    conversionFactor: 1,
    mme: 20,
    statusDetail:
      '20 mg/day Hydrocodone × 1 = 20 MME/day (CDC 2022). Educational comparison only — not for opioid switching.',
  },
  prose:
    'Hydrocodone 20 mg/day × conversion factor 1 equals 20 MME/day (CDC 2022).',
} as const;

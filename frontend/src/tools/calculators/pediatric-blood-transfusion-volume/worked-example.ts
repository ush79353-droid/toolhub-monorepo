/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Transfusion volume for 1 g/dL Hb rise',
  inputs: {
    weightKg: 10,
    hbIncrementGdL: 1,
    hematocritPercent: 60,
  },
  outputs: {
    volumeMl: 50,
    hematocritFraction: 0.6,
  },
  prose:
    'For a 10 kg child needing a 1 g/dL hemoglobin rise with product hematocrit 60%, the estimated transfusion volume is 50 mL.',
} as const;

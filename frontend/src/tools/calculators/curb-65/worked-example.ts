/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age ≥65 alone on CURB-65',
  inputs: {
    confusion: 'no',
    bunText: '15',
    bunUnit: 'mg_dl_bun',
    respiratoryRateText: '20',
    systolicBpText: '110',
    diastolicBpText: '70',
    ageText: '65',
  },
  outputs: {
    score: 1,
    points: {
      confusion: 0,
      urea: 0,
      respiratory: 0,
      bloodPressure: 0,
      age: 1,
    },
    bandLabel: 'Low risk (0–1)',
    statusHeadline: 'CURB-65 score',
    statusDetail:
      'Score 1/5 — Low risk (0–1). C0 U0 R0 B0 65=1. Educational only.',
  },
  prose:
    'With no confusion, BUN 15 mg/dL, RR 20, BP 110/70, and age 65, CURB-65 scores 1/5 (Low risk).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hb 15 / Hct 45 / RBC 5',
  inputs: {
    sex: 'female' as const,
    hemoglobinText: '15',
    hematocritText: '45',
    rbcText: '5',
  },
  outputs: {
    mchPg: 30,
    mchcGDl: 33.33,
    mcvFl: 90,
    formattedMch: '30',
    formattedMchc: '33.33',
    formattedMcv: '90',
  },
  prose:
    'With hemoglobin 15 g/dL, hematocrit 45%, and RBC 5×10⁶/µL, MCH is 30 pg/cell, MCHC is 33.33 g/dL, and MCV is 90 fL.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lille score for age 50 with falling bilirubin',
  inputs: {
    ageYears: 50,
    ptSec: 20,
    creatinine: 1,
    creatinineUnit: 'mg/dL' as const,
    albumin: 25,
    albuminUnit: 'g/L' as const,
    bilirubinDay0: 200,
    bilirubinDay7: 150,
    bilirubinUnit: 'umol/L' as const,
  },
  outputs: {
    score: 0.24085458079833613,
    formattedScore: '0.241',
    linearPredictorR: 1.1479999999999992,
    renalInsufficiency: 0,
  },
  prose:
    'For age 50, PT 20 s, creatinine 1 mg/dL, albumin 25 g/L, and bilirubin 200→150 µmol/L, the Lille score is 0.241 (R ≈ 1.148).',
} as const;

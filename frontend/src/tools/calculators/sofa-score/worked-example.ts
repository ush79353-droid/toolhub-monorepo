/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed organ dysfunction SOFA total 7',
  inputs: {
    respiratory: 'lt300',
    coagulation: 'lt150',
    liver: '1_2_1_9',
    cardiovascular: 'map_lt70',
    cns: 'gcs13_14',
    renal: 'cr_1_2_1_9',
  },
  outputs: {
    respiratory: 2,
    coagulation: 1,
    liver: 1,
    cardiovascular: 1,
    cns: 1,
    renal: 1,
    total: 7,
  },
  prose:
    'With PaO2/FiO2 <300 (2), platelets <150 (1), bilirubin 1.2–1.9 (1), MAP <70 (1), GCS 13–14 (1), and creatinine 1.2–1.9 (1), the SOFA total is 7.',
} as const;

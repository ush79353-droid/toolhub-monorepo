/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'SAPS II score for an 80-year-old medical admission',
  inputs: {
    age: 80,
    hr: 80,
    sbp: 120,
    tempC: 37,
    gcs: 15,
    ventilated: false,
    pao2Fio2: null,
    urineMlDay: 1500,
    ureaMmol: 5,
    sodium: 140,
    potassium: 4,
    bicarbonate: 24,
    bilirubinMgDl: 1,
    wbc: 8,
    chronic: 'none',
    admission: 'medical',
  },
  outputs: {
    totalScore: 24,
    mortalityPercent: 5.8,
  },
  prose:
    'An 80-year-old medical admission with otherwise normal vitals and labs scores 24 SAPS II points, corresponding to a 5.8% estimated hospital mortality.',
} as const;

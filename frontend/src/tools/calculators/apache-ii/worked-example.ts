/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal physiology under age 45',
  inputs: {
    age: 40,
    organInsufficiency: 'no' as const,
    surgeryCategory: 'none' as const,
    renalFailure: 'none' as const,
    temperature: 37,
    temperatureUnit: 'C' as const,
    gcs: 15,
    map: 90,
    heartRate: 80,
    respiratoryRate: 16,
    fio2Branch: 'lt50' as const,
    pao2Band: 'gt70' as const,
    aaGradient: null,
    hematocrit: 40,
    wbcPerUl: 8000,
    arterialPh: 7.4,
    potassium: 4,
    sodium: 140,
    creatinine: 1,
  },
  outputs: {
    total: 0,
    acutePhysiology: 0,
    agePoints: 0,
    chronicHealthPoints: 0,
    gcsPoints: 0,
  },
  prose:
    'A 40-year-old with normal vitals, labs, and GCS 15 scores APACHE II total 0 (APS 0 + age 0 + chronic health 0).',
} as const;

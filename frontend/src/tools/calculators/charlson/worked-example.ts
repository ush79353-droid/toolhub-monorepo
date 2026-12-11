/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CCI zero with no comorbidities under age 50',
  inputs: {
    ageBand: 'lt50' as const,
    myocardialInfarction: 'no' as const,
    congestiveHeartFailure: 'no' as const,
    peripheralVascularDisease: 'no' as const,
    cerebrovascularDisease: 'no' as const,
    dementia: 'no' as const,
    chronicPulmonaryDisease: 'no' as const,
    rheumatologicDisease: 'no' as const,
    pepticUlcerDisease: 'no' as const,
    liverDisease: 'none' as const,
    diabetes: 'none' as const,
    hemiplegiaOrParaplegia: 'no' as const,
    renalDisease: 'no' as const,
    malignancy: 'none' as const,
    leukemia: 'no' as const,
    lymphoma: 'no' as const,
    aids: 'no' as const,
  },
  outputs: {
    score: 0,
    tenYearSurvival: 0.983,
    formattedTenYearSurvivalPercent: '98%',
  },
  prose:
    'With no comorbidities and age under 50, the Charlson Comorbidity Index score is 0 and estimated 10-year survival is 98%.',
} as const;

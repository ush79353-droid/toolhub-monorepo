/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Reference multipara, BMI 22, age 28',
  inputs: {
    ageYears: 28,
    bmi: 22,
    isBlack: false,
    nulliparous: false,
    smoking: false,
    chronicHypertension: false,
    pregestationalDiabetes: false,
  },
  outputs: {
    probabilityPercent: 0.10299649610272019,
    formattedProbability: '0.103%',
    oneInN: 971,
    formattedOneInN: '1 in 971',
    logit: -6.8772,
    formattedLogit: '-6.8772',
    bmi: 22,
    formattedBmi: '22.0',
    bmiCategoryLabel: 'BMI < 25',
  },
  prose:
    'For a 28-year-old multiparous woman with BMI 22 and no smoking, hypertension, or pregestational diabetes, the Trudell 2017 model estimates about a 0.103% stillbirth risk (1 in 971) from ≥32 weeks.',
} as const;

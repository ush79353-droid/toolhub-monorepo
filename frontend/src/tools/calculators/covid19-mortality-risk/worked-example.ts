/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 85 female, no comorbidities (China CDC 2020)',
  inputs: {
    ageRaw: '85',
    sex: 'female',
    cardiovascular: 'no',
    diabetes: 'no',
    respiratory: 'no',
    hypertension: 'no',
    malignancy: 'no',
    chartMode: 'age',
  },
  outputs: {
    ageBandLabel: '80+',
    ageCfrPercent: 14.8,
    sexCfrPercent: 1.7,
  },
  prose:
    'For age 85 (band 80+) in the China CDC early-2020 cohort, the published marginal CFR is 14.8%, and the female sex stratum CFR is 1.7%.',
} as const;

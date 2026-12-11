/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ADHD IR educational start for age 8',
  inputs: {
    ageYearsText: '8',
    indication: 'adhd' as const,
    tabletStrengthMg: 5 as const,
  },
  outputs: {
    outcome: 'label_reference',
    educationalStartingDoseMg: 5,
    ageYears: 8,
    populationLabel: 'Children/adolescents 6–17 years (ADHD, IR)',
  },
  prose:
    'For an 8-year-old with ADHD, the educational IR starting dose reference is 5 mg once or twice daily.',
} as const;

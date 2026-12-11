/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Favorable R-IPI defaults (score 0)',
  inputs: {
    ageYearsText: '',
    stage: 'stage_1_2' as const,
    extranodalSites: 'zero_one' as const,
    ldh: 'normal' as const,
    ecog: 'zero_one' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    riskGroup: 'low' as const,
    riskGroupLabel: 'Low risk (score 0)',
    fourYearProgressionFreeSurvivalPercent: 94,
    fourYearOverallSurvivalPercent: 94,
    statusHeadline: 'Low risk — enter age for full score',
  },
  prose:
    'With stage I–II, ≤1 extranodal site, normal LDH, and ECOG 0–1 (age ≤60 assumed), the R-IPI score is 0 with about 94% 4-year PFS and OS.',
} as const;

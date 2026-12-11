/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Female patient with no positive criteria',
  inputs: {
    sex: 'female' as const,
    previousArthritisAttack: 'no' as const,
    onsetWithinOneDay: 'no' as const,
    jointRedness: 'no' as const,
    firstMtpInvolved: 'no' as const,
    hypertensionOrCvd: 'no' as const,
    serumUricAcidAboveThreshold: 'no' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    band: 'unlikely' as const,
    bandLabel: 'Gout unlikely',
    cohortPrevalencePercent: 2.2,
  },
  prose:
    'A female patient with all Janssens criteria answered no scores 0 (Gout unlikely), matching about 2.2% gout prevalence in the validation cohort.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LRINEC score with CRP ≥150 only',
  inputs: {
    crp: 'ge150' as const,
    wbc: 'lt15' as const,
    hemoglobin: 'gt135' as const,
    sodium: 'ge135' as const,
    creatinine: 'le16' as const,
    glucose: 'le180' as const,
  },
  outputs: {
    totalScore: 4,
    risk: 'low' as const,
    interpretation:
      'LRINEC 4: low risk category in the original Wong banding (≤5). This score does not reliably rule out necrotizing infection.',
  },
  prose:
    'With CRP ≥150 mg/L and other labs in the lowest-point bands, the LRINEC total is 4 (low risk).',
} as const;

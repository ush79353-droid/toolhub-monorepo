/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CHA₂DS₂-VASc score with no risk factors',
  inputs: {
    chf: 'no' as const,
    hypertension: 'no' as const,
    ageBand: 'under65' as const,
    diabetes: 'no' as const,
    female: 'no' as const,
    priorStrokeTie: 'no' as const,
    vascularDisease: 'no' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    riskBand: 'low' as const,
    riskBandLabel: 'low risk group',
    strokeRiskPercent: 0.2,
    compositeRiskPercent: 0.3,
    formattedStrokeRisk: '0.2%',
    formattedCompositeRisk: '0.3%',
  },
  prose:
    'With no CHA₂DS₂-VASc risk factors (score 0), annual stroke risk is 0.2% and stroke/TIA or peripheral embolism risk is 0.3% (low risk group).',
} as const;

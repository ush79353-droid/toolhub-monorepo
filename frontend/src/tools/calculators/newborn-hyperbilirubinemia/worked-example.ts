/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '45-hour full-term well newborn (lower risk)',
  inputs: {
    ageHours: 45,
    gestation: 'fullTerm' as const,
    riskFactors: 'absent' as const,
    tsbMgDl: null,
  },
  outputs: {
    riskTier: 'lower' as const,
    phototherapyMgDl: 14.77,
    exchangeMgDl: 21.78,
  },
  prose:
    'At 45 hours of age, a ≥38-week well newborn (lower risk, AAP 2004) has historical phototherapy and exchange thresholds of 14.77 mg/dL and 21.78 mg/dL.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GRACE score for ACS risk stratification',
  inputs: {
    age: 68,
    heartRateBpm: 95,
    systolicBpMmHg: 110,
    creatinineMgDl: 1.3,
    killipClass: 'II' as const,
    cardiacArrest: false,
    stDeviation: true,
    elevatedEnzymes: true,
  },
  outputs: {
    totalScore: 188,
    formattedScore: '188',
    riskCategory: 'high' as const,
    riskCategoryLabel: 'High risk',
  },
  prose:
    'Age 68, HR 95, SBP 110, creatinine 1.3 mg/dL, Killip II, no arrest, ST deviation yes, and elevated enzymes yes give a GRACE score of 188 (High risk).',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PERC rule-out with all criteria absent',
  inputs: {
    lowPretestProbabilityConfirmed: true,
    allCriteriaAssessed: true,
    criteria: {
      ageGe50: false,
      heartRateGe100: false,
      o2SatBelow95: false,
      unilateralLegSwelling: false,
      hemoptysis: false,
      priorDvtPe: false,
      recentSurgeryTrauma: false,
      exogenousEstrogen: false,
    },
  },
  outputs: {
    positiveCount: 0,
    formattedPositiveCount: '0',
    interpretationKind: 'rule_out' as const,
    interpretation:
      'Pulmonary embolism can be ruled out in this patient, as the overall risk is below 2%.',
  },
  prose:
    'With low pretest probability confirmed, all eight PERC criteria assessed as absent, and zero positives, PE can be ruled out (overall risk below 2%).',
} as const;

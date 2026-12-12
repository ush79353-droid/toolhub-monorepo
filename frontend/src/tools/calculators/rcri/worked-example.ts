/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RCRI class I — no risk factors',
  inputs: {
    cerebrovascularDisease: 'no' as const,
    congestiveHeartFailure: 'no' as const,
    ischemicHeartDisease: 'no' as const,
    creatinineAbove2: 'no' as const,
    insulinTreatment: 'no' as const,
    highRiskSurgery: 'no' as const,
  },
  outputs: {
    totalPoints: 0,
    rcriClass: 'I' as const,
    riskPercent: 3.9,
    formattedPoints: '0',
    formattedRisk: '3.9',
    interpretation:
      'According to the RCRI score, the patient is assigned to class I.',
  },
  prose:
    'With all six Lee factors answered no, the RCRI total is 0 points (class I) with a CCS 2017 pooled 30-day risk estimate of 3.9%.',
} as const;

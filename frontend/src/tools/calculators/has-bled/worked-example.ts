/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HAS-BLED with no risk factors',
  inputs: {
    hypertension: 'no' as const,
    abnormalRenal: 'no' as const,
    abnormalLiver: 'no' as const,
    strokeHistory: 'no' as const,
    bleeding: 'no' as const,
    labileInr: 'no' as const,
    ageOver65: 'no' as const,
    alcohol: 'no' as const,
    drugs: 'no' as const,
  },
  outputs: {
    score: 0,
    formattedScore: '0',
    riskBand: 'low' as const,
    riskBandLabel: 'low risk group',
    bleedingRiskPercent: 1.13,
    formattedBleedingRisk: '1.1%',
    eventsPer100PatientYears: 1.13,
    formattedEventsRate: '1.1',
  },
  prose:
    'With no HAS-BLED risk factors selected, the score is 0 (low risk group), corresponding to 1.13 bleeds per 100 patient-years (1.1%).',
} as const;

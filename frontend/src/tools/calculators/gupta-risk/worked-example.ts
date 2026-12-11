/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 50, ASA I, anorectal, creatinine 1.0',
  inputs: {
    ageYears: '50',
    functionalStatus: 'independent' as const,
    asaClass: 'I' as const,
    creatinineValue: '1.0',
    creatinineUnit: 'mgDl' as const,
    creatinineNotMeasured: false,
    procedure: 'anorectal' as const,
  },
  outputs: {
    logOdds: -9.58,
    micaRiskPercent: 0.006909217366797592,
    formattedMicaPercent: '0.01%',
  },
  prose:
    'For a 50-year-old independent patient, ASA I, creatinine 1.0 mg/dL, and anorectal surgery, MICA risk is about 0.01% (log-odds −9.58).',
} as const;

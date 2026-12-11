/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Direct creatinine clearance from timed urine',
  inputs: {
    urineCreatinineMgDl: 100,
    urineVolumeMl: 1440,
    serumCreatinineMgDl: 1,
    collectionMinutes: 1440,
  },
  outputs: {
    directCrClMlMin: 100,
  },
  prose:
    'With urine creatinine 100 mg/dL, serum creatinine 1 mg/dL, and 1440 mL collected over 1440 minutes, direct creatinine clearance is 100 mL/min.',
} as const;

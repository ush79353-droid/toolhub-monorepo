/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Screenshot fixture PT14 control12 bili2',
  inputs: {
    patientPtSec: 14,
    controlPtSec: 12,
    bilirubin: 2,
    bilirubinUnit: 'mg/dL' as const,
  },
  outputs: {
    mdf: 11.2,
    formattedMdf: '11.2',
    aboveThreshold: false,
  },
  prose:
    'With patient PT 14 s, control PT 12 s, and bilirubin 2 mg/dL, the Maddrey discriminant function is 11.2 (below the >32 threshold).',
} as const;

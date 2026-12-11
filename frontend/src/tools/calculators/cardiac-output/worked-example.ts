/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fick cardiac output from VO₂ and AV O₂ difference',
  inputs: {
    vo2MlPerMin: 250,
    arterialContentMlPerL: 200,
    venousContentMlPerL: 150,
  },
  outputs: {
    cardiacOutputLPerMin: 5,
  },
  prose:
    'With VO₂ 250 mL/min and arterial−venous O₂ content difference 50 mL/L (200 − 150), Fick cardiac output is 5 L/min.',
} as const;

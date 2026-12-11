/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exudate by pleural/serum protein ratio',
  inputs: {
    pleuralProteinText: '3.1',
    serumProteinText: '6',
  },
  outputs: {
    proteinRatio: 0.517,
    proteinCriterionMet: true,
    classification: 'exudate',
    statusHeadline: 'Exudate (Light’s criteria met)',
  },
  prose:
    'With pleural protein 3.1 and serum protein 6, the protein ratio is 0.517 (>0.5), so Light’s criteria classify the fluid as an exudate.',
} as const;

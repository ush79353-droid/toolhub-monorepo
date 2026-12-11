/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DNA ACGT to mRNA and protein',
  inputs: {
    direction: 'dna_to_mrna' as const,
    sequence: 'ACGT',
  },
  outputs: {
    cleanedInput: 'ACGT',
    dnaSequence: 'ACGT',
    mrnaSequence: 'UGCA',
    protein: 'CYS',
    interpretation: 'DNA ACGT → mRNA UGCA → CYS.',
  },
  prose: 'DNA ACGT transcribes to mRNA UGCA, which translates to CYS.',
} as const;

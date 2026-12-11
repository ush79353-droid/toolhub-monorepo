/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Brown × brown default genotype mix',
  inputs: {
    fatherColor: 'brown',
    motherColor: 'brown',
    fatherGenes: {
      'brown-brown': 0,
      'brown-green': 50,
      'brown-blue': 50,
      'green-green': 0,
      'green-blue': 0,
      'blue-blue': 0,
    },
    motherGenes: {
      'brown-brown': 0,
      'brown-green': 50,
      'brown-blue': 50,
      'green-green': 0,
      'green-blue': 0,
      'blue-blue': 0,
    },
  },
  outputs: {
    brownPercent: 75,
    greenPercent: 18.75,
    bluePercent: 6.25,
  },
  prose:
    'With both parents brown-eyed under the default genotype mix, the model estimates 75% brown, 18.75% green, and 6.25% blue for the baby.',
} as const;

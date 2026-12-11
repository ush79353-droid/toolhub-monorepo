/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'SHS scores 6, 6, 6, 3',
  inputs: {
    generalHappy: 6,
    comparedToPeers: 6,
    happyCharacterization: 6,
    unhappyCharacterization: 3,
  },
  outputs: {
    item4Adjusted: 5,
    mean: 5.75,
    formattedMean: '5.75',
  },
  prose:
    'With SHS answers 6, 6, 6, and 3 (item 4 reverse-scored to 5), the Subjective Happiness Scale mean is 5.75.',
} as const;

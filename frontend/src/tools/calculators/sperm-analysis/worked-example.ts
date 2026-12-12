/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Total and functional sperm from volume and percentages',
  inputs: {
    volumeMl: 3,
    concentrationMlnPerMl: 50,
    motilityPct: 60,
    vitalityPct: 70,
    morphologyPct: 4,
  },
  outputs: {
    totalSpermMillion: 150,
    functionalSpermMillion: 2.52,
  },
  prose:
    'A 3 mL sample at 50 million/mL with 60% motility, 70% vitality, and 4% morphology yields 150 million total sperm and an estimated 2.52 million functional sperm.',
} as const;

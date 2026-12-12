/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard Taylor rule with 2 pp inflation gap and 5% output gap',
  inputs: {
    neutralRealRate: 2,
    currentInflation: 4,
    targetInflation: 2,
    actualGdp: 21,
    potentialGdp: 20,
    inflationCoefficient: 0.5,
    outputCoefficient: 0.5,
  },
  outputs: {
    inflationGap: 2,
    outputGap: 5,
    rate: 9.5,
    formattedRate: '9.50%',
  },
  prose:
    'With a 2% neutral real rate, 4% inflation (2% target), and GDP of 21 vs potential 20, the standard Taylor rule rate is 9.50%.',
} as const;

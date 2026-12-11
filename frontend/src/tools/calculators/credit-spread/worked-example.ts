/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Credit spread from corporate and government yields',
  inputs: {
    solveTarget: 'spread' as const,
    corporateBondYield: '5.30',
    governmentBondYield: '1.80',
  },
  outputs: {
    corporateBondYield: 5.3,
    governmentBondYield: 1.8,
    spreadPercentagePoints: 3.5,
    spreadBasisPoints: 350,
    formattedCorporateYield: '5.30%',
    formattedGovernmentYield: '1.80%',
    formattedSpreadPp: '+3.50 percentage points',
    formattedSpreadBps: '+350 bps',
    signLabel: 'positive' as const,
  },
  prose:
    'A corporate bond yield of 5.30% and a government bond yield of 1.80% give a credit spread of 3.50 percentage points (350 bps).',
} as const;

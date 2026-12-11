/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 m² lease with agent fee',
  inputs: {
    areaM2: 100,
    baseRatePerM2PerYear: 1000,
    opexPerM2PerYear: 200,
    agentPercent: 6,
    agentYears: 2,
  },
  outputs: {
    totalRatePerM2PerYear: 1200,
    annualRent: 120000,
    fee: 14400,
  },
  prose:
    'A 100 m² space at 1,000 per m²/year base plus 200 opex (1,200 total) costs 120,000 in annual rent; a 6% agent fee over 2 years is 14,400.',
} as const;

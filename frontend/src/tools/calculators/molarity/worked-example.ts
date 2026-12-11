/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Molarity from mass, MW, and volume',
  inputs: {
    calculated: 'concentration' as const,
    known: ['mass', 'molecularWeight', 'volume'] as const,
    mass: 100,
    massUnit: 'g' as const,
    molecularWeight: 58.44,
    molecularWeightUnit: 'g_per_mol' as const,
    volume: 2,
    volumeUnit: 'L' as const,
    concentrationUnit: 'M' as const,
  },
  outputs: {
    concentrationM: 0.8555783709787816,
    displayConcentration: 0.8555783709787816,
    formulaUsed: 'M = m / (MW × V)',
    primaryLabel: 'Concentration',
    primaryUnit: 'M',
    summaryText: 'Concentration: 0.855578 M',
  },
  prose:
    'Dissolving 100 g of a solute with MW 58.44 g/mol in 2 L yields a concentration of 0.855578 M.',
} as const;

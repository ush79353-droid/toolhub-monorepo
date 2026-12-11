/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20×13 ft deck with 8×0.5 ft boards',
  inputs: {
    deckLengthFt: 20,
    deckWidthFt: 13,
    boardWidthFt: 0.5,
    boardLengthFt: 8,
    gapFt: 0,
    fastenerType: 'screws' as const,
    boardPrice: 7,
    fastenerPackPrice: 98,
    otherCosts: 0,
  },
  outputs: {
    deckAreaFt2: 260,
    boardAreaFt2: 4,
    boards: 72,
    fasteners: 910,
    fastenerType: 'screws' as const,
    boardsCost: 504,
    fastenersCost: 98,
    otherCosts: 0,
    totalCost: 602,
    interpretation:
      '72 boards (incl. 10% waste) and 910 screws for 260.0 ft²; total ≈ PKR 602.',
  },
  prose:
    'A 20×13 ft deck (260 ft²) with 8×0.5 ft boards needs 72 boards and 910 screws (total cost 602).',
} as const;

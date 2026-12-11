/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unequal board miter at 120°',
  inputs: {
    jointAngleDeg: 120,
    widthACm: 10,
    widthBCm: 15,
  },
  outputs: {
    jointAngleDeg: 120,
    widthACm: 10,
    widthBCm: 15,
    alphaDeg: 40.8934,
    betaDeg: 79.1066,
    sawAlphaDeg: 49.1066,
    sawBetaDeg: 10.8934,
    interpretation: 'α=40.89° · β=79.11° (α+β=θ).',
  },
  prose:
    'For a 120° joint with boards 10 cm and 15 cm wide, the miter angles are α=40.8934° and β=79.1066°.',
} as const;

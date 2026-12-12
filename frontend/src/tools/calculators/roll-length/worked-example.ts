/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Roll length from outer, inner, and thickness',
  inputs: {
    outerDiameterCm: 20,
    innerDiameterCm: 5,
    thicknessMm: 0.2,
  },
  outputs: {
    outerM: 0.2,
    innerM: 0.05,
    thicknessM: 0.0002,
    lengthM: 147.26215563702155,
    approxTurns: 375.00000000000006,
    crossSectionAreaM2: 0.029452431127404314,
  },
  prose:
    'A roll with outer diameter 20 cm, inner diameter 5 cm, and material thickness 0.2 mm holds about 147.262156 m of material (~375 turns).',
} as const;

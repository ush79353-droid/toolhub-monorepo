/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Dense-pack fiberglass R-value',
  inputs: {
    system: 'imperial' as const,
    layers: [{ materialId: 'fiberglass-dense-pack', thickness: 6 }],
  },
  outputs: {
    totalThicknessCm: 15.24,
    totalThicknessIn: 6,
    totalRUs: 24,
    totalRsi: 4.2264,
    displayThickness: 6,
    displayR: 24,
    thicknessUnit: 'in',
    rLabel: 'R-value (US)',
    interpretation:
      'Total thickness 15.24 cm (6 in); R-US 24; RSI 4.226.',
  },
  prose:
    'Six inches of dense-pack fiberglass yields R-US 24 (RSI 4.2264) at a total thickness of 15.24 cm.',
} as const;

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Recessed wainscoting on a 3 m wall with 4 panels',
  inputs: {
    type: 'recessed' as const,
    wallLengthM: 3,
    panels: 4,
    spacingCm: 10,
    panelWidthCm: null,
    endMarginCm: 0,
    chairRailHeightCm: 90,
    capDepthCm: 2,
    topMarginCm: 10,
    bottomMarginCm: 0,
    baseboardCm: 10,
    panelHeightCm: null,
  },
  outputs: {
    wallLengthM: 3,
    panels: 4,
    spacingCm: 10,
    panelWidthCm: 62.5,
    endMarginCm: 0,
    chairRailHeightCm: 90,
    capDepthCm: 2,
    topMarginCm: 10,
    bottomMarginCm: 0,
    baseboardCm: 10,
    panelHeightCm: 68,
    interpretation:
      '4 panels @ 62.5 cm with 10 cm spacing on 3 m; panel height 68 cm.',
  },
  prose:
    'On a 3 m recessed wall with 4 panels and 10 cm spacing, each panel is 62.5 cm wide and 68 cm tall under a 90 cm chair-rail height.',
} as const;
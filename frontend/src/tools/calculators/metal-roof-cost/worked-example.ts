/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Accessible 10×12 m metal roof with 100×50 cm panels',
  inputs: {
    access: 'yes' as const,
    lengthM: 10,
    widthM: 12,
    panelLengthCm: 100,
    panelWidthCm: 50,
    wastePct: 10,
    costPerPanelPkr: 500,
  },
  outputs: {
    roofAreaM2: 120,
    panelAreaCm2: 5000,
    panelAreaM2: 0.5,
    panelsNeeded: 264,
    wastePct: 10,
    costPerPanelPkr: 500,
    totalExpensePkr: 132000,
    interpretation: '264 panels · 132000 PKR.',
  },
  prose:
    'An accessible 10×12 m roof (120 m²) with 100×50 cm panels and 10% waste needs 264 panels at 500 PKR each, for a total of 132000 PKR.',
} as const;

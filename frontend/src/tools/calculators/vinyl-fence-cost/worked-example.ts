/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Material cost for the 10 m vinyl fence fixture',
  inputs: {
    fenceLengthM: 10,
    fenceHeightM: 2,
    panelLengthM: 2,
    panelHeightM: 0.5,
    columnWidthM: 0.1,
    priceColumnPkr: 2500,
    pricePanelPkr: 1800,
    priceTieBeamPkr: 1200,
  },
  outputs: {
    spans: 5,
    layers: 4,
    columns: 6,
    panels: 20,
    tieBeams: 5,
    costColumns: 15000,
    costPanels: 36000,
    costTieBeams: 6000,
    totalCost: 57000,
    interpretation: 'Total material 57000 PKR (6 cols · 20 panels · 5 beams).',
  },
  prose:
    'The same 10 m fence run needs 6 columns, 20 panels, and 5 tie beams; at 2,500 / 1,800 / 1,200 PKR per unit the total material cost is 57,000 PKR.',
} as const;
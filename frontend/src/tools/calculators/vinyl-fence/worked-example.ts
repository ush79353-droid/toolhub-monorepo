/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 m fence, 2 m height, 2 m × 0.5 m panels',
  inputs: {
    fenceLengthM: 10,
    fenceHeightM: 2,
    panelLengthM: 2,
    panelHeightM: 0.5,
    columnWidthM: 0.1,
  },
  outputs: {
    spans: 5,
    layers: 4,
    columns: 6,
    panels: 20,
    tieBeams: 5,
    spanLengthM: 2.1,
    interpretation:
      '6 columns · 20 panels · 5 tie beams (5 spans × 4 layers).',
  },
  prose:
    'A 10 m × 2 m fence with 2 m × 0.5 m panels and 0.1 m columns needs 6 columns, 20 panels, and 5 tie beams.',
} as const;
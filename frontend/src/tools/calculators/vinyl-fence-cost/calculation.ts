/**
 * Vinyl fence cost (Omni).
 * Quantities from vinyl-fence engine; total = Σ(count × unit price).
 */

import { calculateVinylFence } from '../vinyl-fence/calculation';
import type { VinylFenceCostResult } from './types';

export const SOURCE_NOTE =
  'Omni vinyl fence cost: same span/layer counts as vinyl fence; total = columns×Pcol + panels×Ppanel + beams×Pbeam.';

export const DISCLAIMER =
  'Educational material-cost estimate. No labor, tax, waste, or footing costs.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateVinylFenceCost(input: {
  fenceLengthM: number;
  fenceHeightM: number;
  panelLengthM: number;
  panelHeightM: number;
  columnWidthM: number;
  priceColumnPkr: number;
  pricePanelPkr: number;
  priceTieBeamPkr: number;
}): VinylFenceCostResult {
  if (input.priceColumnPkr < 0 || input.pricePanelPkr < 0 || input.priceTieBeamPkr < 0) {
    throw new Error('Unit prices must be non-negative');
  }

  const qty = calculateVinylFence({
    fenceLengthM: input.fenceLengthM,
    fenceHeightM: input.fenceHeightM,
    panelLengthM: input.panelLengthM,
    panelHeightM: input.panelHeightM,
    columnWidthM: input.columnWidthM,
  });

  const costColumns = qty.columns * input.priceColumnPkr;
  const costPanels = qty.panels * input.pricePanelPkr;
  const costTieBeams = qty.tieBeams * input.priceTieBeamPkr;
  const totalCost = costColumns + costPanels + costTieBeams;

  return {
    spans: qty.spans,
    layers: qty.layers,
    columns: qty.columns,
    panels: qty.panels,
    tieBeams: qty.tieBeams,
    costColumns: round(costColumns, 2),
    costPanels: round(costPanels, 2),
    costTieBeams: round(costTieBeams, 2),
    totalCost: round(totalCost, 2),
    interpretation: `Total material ${round(totalCost, 2)} PKR (${qty.columns} cols · ${qty.panels} panels · ${qty.tieBeams} beams).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/**
 * Vinyl / prefab fence components (Omni Vinyl Fence Calculator).
 *
 * spanLength = panelLength + columnWidth
 * spans = ceil((fenceLength - columnWidth) / spanLength)
 * layers = ceil(fenceHeight / panelHeight)
 * columns = spans + 1
 * panels = spans × layers
 * tieBeams = spans
 */

import type { VinylFenceResult } from './types';

export const SOURCE_NOTE =
  'Omni vinyl fence: spans=ceil((L−col)/(panel+col)); layers=ceil(H/panelH); columns=spans+1; panels=spans×layers; beams=spans.';

export const DISCLAIMER =
  'Educational material estimate. Not a wind-load or code design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateVinylFence(input: {
  fenceLengthM: number;
  fenceHeightM: number;
  panelLengthM: number;
  panelHeightM: number;
  columnWidthM: number;
}): VinylFenceResult {
  const {
    fenceLengthM,
    fenceHeightM,
    panelLengthM,
    panelHeightM,
    columnWidthM,
  } = input;

  if (!(fenceLengthM > columnWidthM)) {
    throw new Error('Fence length must exceed column width');
  }
  if (!(fenceHeightM > 0) || !(panelLengthM > 0) || !(panelHeightM > 0)) {
    throw new Error('Fence and panel dimensions must be positive');
  }
  if (!(columnWidthM > 0)) throw new Error('Column width must be positive');

  const spanLengthM = panelLengthM + columnWidthM;
  const spans = Math.ceil((fenceLengthM - columnWidthM) / spanLengthM);
  const layers = Math.ceil(fenceHeightM / panelHeightM);
  if (spans < 1 || layers < 1) {
    throw new Error('Could not derive spans or layers');
  }

  const columns = spans + 1;
  const panels = spans * layers;
  const tieBeams = spans;

  return {
    spans,
    layers,
    columns,
    panels,
    tieBeams,
    spanLengthM: round(spanLengthM, 4),
    interpretation: `${columns} columns · ${panels} panels · ${tieBeams} tie beams (${spans} spans × ${layers} layers).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

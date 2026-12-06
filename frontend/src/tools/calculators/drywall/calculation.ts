/**
 * Drywall / sheetrock panel takeoff.
 *
 * Wall area = 2(L+W)×H
 * + ceiling L×W when included
 * + sloped triangles n×(b×h/2)
 * − door/window openings
 * Panels = ceil( net × (1 + waste%/100) / panelArea )
 *
 * Panel sizes: Omni US 4×8…4×12 and metric 1200×… sheets.
 */

import type { DrywallResult } from './types';

export const SOURCE_NOTE =
  'Walls 2(L+W)H ± ceiling ± slope triangles − openings; ceil panels with waste.';

export const DISCLAIMER =
  'Educational drywall estimate. Buy spare sheets for cuts and future repair.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDrywall(input: {
  lengthM: number;
  widthM: number;
  heightM: number;
  includeCeiling: boolean;
  slopeBaseM: number;
  slopeHeightM: number;
  slopeCount: number;
  doorCount: number;
  doorHeightCm: number;
  doorWidthCm: number;
  windowCount: number;
  windowHeightCm: number;
  windowWidthCm: number;
  panelAreaM2: number;
  wastePercent: number;
  costPerPanel: number | null;
}): DrywallResult {
  if (
    !(input.lengthM > 0) ||
    !(input.widthM > 0) ||
    !(input.heightM > 0)
  ) {
    throw new Error('Room dimensions must be positive');
  }
  if (!(input.panelAreaM2 > 0)) {
    throw new Error('Panel coverage must be positive');
  }
  if (input.wastePercent < 0) {
    throw new Error('Waste percent must be non-negative');
  }

  const wallAreaM2 = 2 * (input.lengthM + input.widthM) * input.heightM;
  const ceilingAreaM2 = input.includeCeiling
    ? input.lengthM * input.widthM
    : 0;
  const slopeAreaM2 =
    input.slopeCount > 0 &&
    input.slopeBaseM > 0 &&
    input.slopeHeightM > 0
      ? input.slopeCount *
        ((input.slopeBaseM * input.slopeHeightM) / 2)
      : 0;
  const grossAreaM2 = wallAreaM2 + ceilingAreaM2 + slopeAreaM2;

  const doors =
    (input.doorHeightCm / 100) *
    (input.doorWidthCm / 100) *
    Math.max(0, input.doorCount);
  const windows =
    (input.windowHeightCm / 100) *
    (input.windowWidthCm / 100) *
    Math.max(0, input.windowCount);
  const openingsAreaM2 = doors + windows;
  const netAreaM2 = Math.max(0, grossAreaM2 - openingsAreaM2);
  const withWaste = netAreaM2 * (1 + input.wastePercent / 100);
  const panels = Math.ceil(withWaste / input.panelAreaM2);
  const totalCost =
    input.costPerPanel === null ? null : panels * input.costPerPanel;

  return {
    grossAreaM2: round(grossAreaM2, 4),
    openingsAreaM2: round(openingsAreaM2, 4),
    netAreaM2: round(netAreaM2, 4),
    panelAreaM2: round(input.panelAreaM2, 4),
    panels,
    totalCost: totalCost === null ? null : round(totalCost, 2),
    interpretation: `${panels} panel${panels === 1 ? '' : 's'} for ${round(netAreaM2, 2)} m² net (${input.wastePercent}% waste).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

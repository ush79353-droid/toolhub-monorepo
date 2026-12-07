/**
 * Metal roof cost (Omni Metal Roof Cost Calculator).
 * Accessible: roofArea = L × W
 * Footprint: roofArea = L × W × pitchMultiplier
 * panelArea = panelL × panelW
 * panels = ceil((roofArea/panelArea) × (1+waste%))  — Omni advises ~10% extra
 * total = panels × costPerPanel
 * Source: https://www.omnicalculator.com/construction/metal-roof-cost
 */

import type { MetalRoofCostResult, RoofAccess } from './types';

export const SOURCE_NOTE =
  'Omni metal roof cost: roof area ÷ panel area (ceil), optional waste; total = panels × price.';

export const DISCLAIMER =
  'Educational panel takeoff in PKR. Not a contractor bid or structural design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateMetalRoofCost(input: {
  access: RoofAccess;
  lengthM: number;
  widthM: number;
  pitchMultiplier?: number;
  panelLengthCm: number;
  panelWidthCm: number;
  wastePct?: number;
  costPerPanelPkr?: number | null;
}): MetalRoofCostResult {
  const { access, lengthM, widthM, panelLengthCm, panelWidthCm } = input;
  if (!(lengthM > 0) || !(widthM > 0)) {
    throw new Error('Roof length and width must be positive.');
  }
  if (!(panelLengthCm > 0) || !(panelWidthCm > 0)) {
    throw new Error('Panel dimensions must be positive.');
  }
  const mult =
    access === 'yes' ? 1 : (input.pitchMultiplier ?? Number.NaN);
  if (!(mult > 0)) {
    throw new Error('Pitch multiplier must be positive when using footprint.');
  }
  const wastePct = input.wastePct ?? 10;
  if (wastePct < 0) throw new Error('Waste must be non-negative.');

  const roofAreaM2 = lengthM * widthM * mult;
  const panelAreaCm2 = panelLengthCm * panelWidthCm;
  const panelAreaM2 = panelAreaCm2 / 10_000;
  const raw = (roofAreaM2 / panelAreaM2) * (1 + wastePct / 100);
  const panelsNeeded = Math.max(0, Math.ceil(raw - 1e-12)) + 0;
  const price = input.costPerPanelPkr ?? null;
  if (price !== null && price < 0) {
    throw new Error('Panel cost must be non-negative.');
  }
  const totalExpensePkr = price === null ? null : panelsNeeded * price;

  return {
    roofAreaM2: round(roofAreaM2, 6),
    panelAreaCm2: round(panelAreaCm2, 4),
    panelAreaM2: round(panelAreaM2, 8),
    panelsNeeded,
    wastePct: round(wastePct, 4),
    costPerPanelPkr: price === null ? null : round(price, 2),
    totalExpensePkr:
      totalExpensePkr === null ? null : round(totalExpensePkr, 2),
    interpretation:
      totalExpensePkr == null
        ? `${panelsNeeded} panels for ${round(roofAreaM2, 3)} m².`
        : `${panelsNeeded} panels · ${round(totalExpensePkr, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/**
 * Vinyl siding (Omni Vinyl Siding Calculator).
 *
 * netArea = H×W − openings
 * areaWithWaste = netArea × (1 + waste%)
 * pieces = ceil(areaWithWaste / (panelL × panelH))
 * undersill = W + nWin × winW
 * starter = W
 * jChannel = 2H + nWin×(winW + 2×winH) + nDoor×(2×doorH + doorW)
 */

import type { VinylSidingResult } from './types';

export const SOURCE_NOTE =
  'Omni vinyl siding: net=area−openings; waste once; pieces=ceil; trim lengths per Omni edge formulas.';

export const DISCLAIMER =
  'Educational material estimate. Confirm panel coverage and trim with your supplier.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateVinylSiding(input: {
  wallHeightM: number;
  wallWidthM: number;
  doorCount: number;
  windowCount: number;
  doorWidthM: number;
  doorHeightM: number;
  windowWidthM: number;
  windowHeightM: number;
  panelLengthM: number;
  panelHeightM: number;
  pricePerM2Pkr: number;
  wastePct: number;
  jChannelPricePerM: number;
  undersillPricePerM: number;
  starterPricePerM: number;
}): VinylSidingResult {
  if (!(input.wallHeightM > 0) || !(input.wallWidthM > 0)) {
    throw new Error('Wall dimensions must be positive');
  }
  if (input.doorCount < 0 || input.windowCount < 0) {
    throw new Error('Opening counts must be non-negative');
  }
  if (!(input.panelLengthM > 0) || !(input.panelHeightM > 0)) {
    throw new Error('Panel size must be positive');
  }
  if (input.wastePct < 0) throw new Error('Waste must be non-negative');

  const grossAreaM2 = input.wallHeightM * input.wallWidthM;
  const openingsAreaM2 =
    input.doorCount * input.doorWidthM * input.doorHeightM +
    input.windowCount * input.windowWidthM * input.windowHeightM;
  if (openingsAreaM2 >= grossAreaM2) {
    throw new Error('Openings exceed wall area');
  }
  const netAreaM2 = grossAreaM2 - openingsAreaM2;
  const areaWithWasteM2 = netAreaM2 * (1 + input.wastePct / 100);
  const panelAreaM2 = input.panelLengthM * input.panelHeightM;
  const pieces = Math.ceil(areaWithWasteM2 / panelAreaM2);

  const undersillLengthM =
    input.wallWidthM + input.windowCount * input.windowWidthM;
  const starterLengthM = input.wallWidthM;
  const jChannelLengthM =
    2 * input.wallHeightM +
    input.windowCount *
      (input.windowWidthM + 2 * input.windowHeightM) +
    input.doorCount * (2 * input.doorHeightM + input.doorWidthM);

  const vinylCost = pieces * panelAreaM2 * input.pricePerM2Pkr;
  const jChannelCost = jChannelLengthM * input.jChannelPricePerM;
  const undersillCost = undersillLengthM * input.undersillPricePerM;
  const starterCost = starterLengthM * input.starterPricePerM;
  const totalCost = vinylCost + jChannelCost + undersillCost + starterCost;

  return {
    grossAreaM2: round(grossAreaM2, 4),
    openingsAreaM2: round(openingsAreaM2, 4),
    netAreaM2: round(netAreaM2, 4),
    areaWithWasteM2: round(areaWithWasteM2, 4),
    panelAreaM2: round(panelAreaM2, 6),
    pieces,
    vinylCost: round(vinylCost, 2),
    jChannelLengthM: round(jChannelLengthM, 4),
    jChannelCost: round(jChannelCost, 2),
    undersillLengthM: round(undersillLengthM, 4),
    undersillCost: round(undersillCost, 2),
    starterLengthM: round(starterLengthM, 4),
    starterCost: round(starterCost, 2),
    totalCost: round(totalCost, 2),
    interpretation: `${pieces} panels · net ${round(netAreaM2, 2)} m² · total ${round(totalCost, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

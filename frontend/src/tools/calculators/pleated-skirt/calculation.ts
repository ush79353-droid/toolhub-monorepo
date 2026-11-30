/**
 * Pleated skirt math — pure functions, cm base.
 *
 * Conventions:
 * - W = finished waist circumference at pleated edge
 * - P = desired visible pleat width; N = round(W/P); P' = W/N
 * - Fold depth D defaults to P' (full-depth knife/box model)
 * - Fabric per pleat take-up U = 2D (two fold faces)
 * - Flat pleated strip width before side seams: W + N·U = W + 2ND
 *   When D = P' and N = W/P': width = 3W = N·3P' (classic 3:1)
 * - Skirt cutting length: Ls + hem + top seam (Sa each, once)
 * - Skirt cutting width: flatPleatedWidth + 2·Sa (one vertical joining seam)
 * - Waistband length: W + overlap + 2·Sa
 * - Folded WB width: 2B + 2·Sa; single-layer: B + 2·Sa
 */

import type {
  LengthUnit,
  PleatType,
  PleatedSkirtResult,
  WaistbandConstruction,
} from './types';
import { PLEAT_TYPE_LABELS, WAISTBAND_LABELS } from './types';

export const CM_PER_MM = 0.1;
export const CM_PER_IN = 2.54;

export function convertLengthToCm(value: number, unit: LengthUnit): number {
  if (unit === 'cm') return value;
  if (unit === 'mm') return value * CM_PER_MM;
  return value * CM_PER_IN;
}

export function convertCmToLength(cm: number, unit: LengthUnit): number {
  if (unit === 'cm') return cm;
  if (unit === 'mm') return cm / CM_PER_MM;
  return cm / CM_PER_IN;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertCmToLength(convertLengthToCm(value, from), to);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  cm: number,
  unit: LengthUnit,
  digits = 2,
): string {
  return `${fmt(convertCmToLength(cm, unit), digits)} ${unit}`;
}

/** N = max(1, round(W/P)) */
export function calculatePleatCount(waistCm: number, pleatWidthCm: number): number {
  if (waistCm <= 0 || pleatWidthCm <= 0) return 0;
  return Math.max(1, Math.round(waistCm / pleatWidthCm));
}

export function calculateAdjustedPleatWidth(
  waistCm: number,
  numberOfPleats: number,
): number {
  if (numberOfPleats <= 0) return 0;
  return waistCm / numberOfPleats;
}

/**
 * Fold depth: explicit D, else equals adjusted visible width (full-depth).
 * Knife and box both use U = 2D in this Omega model (documented assumption).
 */
export function calculatePleatDepth(
  adjustedPleatWidthCm: number,
  foldDepthCm: number | null,
): number {
  if (foldDepthCm != null && foldDepthCm > 0) return foldDepthCm;
  return adjustedPleatWidthCm;
}

/** Additional fabric per pleat (hidden folds): U = 2D */
export function calculatePleatTakeUp(foldDepthCm: number): number {
  return 2 * foldDepthCm;
}

export function calculateFlatFabricWidth(
  waistCm: number,
  numberOfPleats: number,
  foldDepthCm: number,
): number {
  return waistCm + numberOfPleats * calculatePleatTakeUp(foldDepthCm);
}

/** Classic knife full-depth: N × 3P (equivalent when D = P) */
export function calculateKnifePleatFabric(
  numberOfPleats: number,
  visibleWidthCm: number,
): number {
  return numberOfPleats * 3 * visibleWidthCm;
}

/** Box: same 2D take-up model; fabric width = W + 2ND */
export function calculateBoxPleatFabric(
  waistCm: number,
  numberOfPleats: number,
  foldDepthCm: number,
): number {
  return calculateFlatFabricWidth(waistCm, numberOfPleats, foldDepthCm);
}

export function calculateSkirtFabricLength(
  skirtLengthCm: number,
  hemAllowanceCm: number,
  topSeamAllowanceCm: number,
): number {
  return skirtLengthCm + hemAllowanceCm + topSeamAllowanceCm;
}

export function calculateSkirtFabricWidth(
  flatPleatedWidthCm: number,
  seamAllowanceCm: number,
): number {
  // Single panel, one joining seam → +2S
  return flatPleatedWidthCm + 2 * seamAllowanceCm;
}

export function calculateWaistbandLength(
  waistCm: number,
  closureOverlapCm: number,
  seamAllowanceCm: number,
): number {
  return waistCm + closureOverlapCm + 2 * seamAllowanceCm;
}

export function calculateWaistbandWidth(
  thicknessCm: number,
  seamAllowanceCm: number,
  construction: WaistbandConstruction,
): number {
  if (construction === 'folded') {
    return 2 * thicknessCm + 2 * seamAllowanceCm;
  }
  return thicknessCm + 2 * seamAllowanceCm;
}

export function calculateRequiredPanels(
  cuttingWidthCm: number,
  usableFabricWidthCm: number,
): number {
  if (usableFabricWidthCm <= 0) return 0;
  return Math.max(1, Math.ceil(cuttingWidthCm / usableFabricWidthCm));
}

/**
 * Purchase length estimate: panels cut along fabric length.
 * Each panel needs skirtFabricLength; joining seams between panels add 2S per join.
 */
export function calculateFabricPurchaseLength(
  skirtFabricLengthCm: number,
  numberOfPanels: number,
): number {
  return skirtFabricLengthCm * numberOfPanels;
}

export function calculateTotalFabricArea(
  skirtLengthCm: number,
  skirtWidthCm: number,
  wbLengthCm: number,
  wbWidthCm: number,
): number {
  return skirtLengthCm * skirtWidthCm + wbLengthCm * wbWidthCm;
}

export function calculatePleatedSkirtResults(params: {
  waistCm: number;
  skirtLengthCm: number;
  seamAllowanceCm: number;
  hemAllowanceCm: number;
  pleatType: PleatType;
  desiredPleatWidthCm: number;
  foldDepthCm: number | null;
  waistbandThicknessCm: number;
  waistbandConstruction: WaistbandConstruction;
  closureOverlapCm: number;
  availableFabricWidthCm: number | null;
}): PleatedSkirtResult {
  const N = calculatePleatCount(params.waistCm, params.desiredPleatWidthCm);
  const Pprime = calculateAdjustedPleatWidth(params.waistCm, N);
  const D = calculatePleatDepth(Pprime, params.foldDepthCm);
  const U = calculatePleatTakeUp(D);
  const flat = calculateFlatFabricWidth(params.waistCm, N, D);
  const classic3 = calculateKnifePleatFabric(N, Pprime);
  const skirtLen = calculateSkirtFabricLength(
    params.skirtLengthCm,
    params.hemAllowanceCm,
    params.seamAllowanceCm,
  );
  const skirtW = calculateSkirtFabricWidth(flat, params.seamAllowanceCm);
  const wbLen = calculateWaistbandLength(
    params.waistCm,
    params.closureOverlapCm,
    params.seamAllowanceCm,
  );
  const wbW = calculateWaistbandWidth(
    params.waistbandThicknessCm,
    params.seamAllowanceCm,
    params.waistbandConstruction,
  );

  let numberOfPanels: number | null = null;
  let widthPerPanelCm: number | null = null;
  let purchaseLen: number | null = null;
  if (
    params.availableFabricWidthCm != null &&
    params.availableFabricWidthCm > 0
  ) {
    // Usable width reduced by one joining seam pair when multi-panel — estimate:
    // First check raw panels; if >1, account for extra join S on each internal edge
    // Simplified: panels = ceil(skirtW / available); width per panel ≈ available
    numberOfPanels = calculateRequiredPanels(
      skirtW,
      params.availableFabricWidthCm,
    );
    widthPerPanelCm = params.availableFabricWidthCm;
    // If multiple panels, each join needs 2S extra total width in layout — re-estimate
    if (numberOfPanels > 1) {
      const joins = numberOfPanels - 1;
      const widthWithJoins = skirtW + joins * 2 * params.seamAllowanceCm;
      numberOfPanels = calculateRequiredPanels(
        widthWithJoins,
        params.availableFabricWidthCm,
      );
    }
    purchaseLen = calculateFabricPurchaseLength(skirtLen, numberOfPanels);
  }

  const area = calculateTotalFabricArea(skirtLen, skirtW, wbLen, wbW);

  const warnings: string[] = [];
  if (Math.abs(Pprime - params.desiredPleatWidthCm) > 0.05) {
    warnings.push(
      `Pleat count rounded to ${N}; visible width adjusted from ${fmt(params.desiredPleatWidthCm, 2)} cm to ${fmt(Pprime, 2)} cm so N·P' = waist.`,
    );
  }
  if (params.desiredPleatWidthCm > params.waistCm) {
    warnings.push('Desired pleat width exceeds waist — count is forced to 1.');
  }
  if (
    Math.abs(flat - classic3) > 0.05 &&
    params.foldDepthCm == null
  ) {
    // full-depth should match; floating only
  }
  if (params.foldDepthCm != null && Math.abs(D - Pprime) > 0.05) {
    warnings.push(
      'Custom fold depth differs from visible pleat width — fabric use is W + 2ND, not necessarily 3:1.',
    );
  }
  if (numberOfPanels != null && numberOfPanels > 1) {
    warnings.push(
      `Panel estimate: ${numberOfPanels} panels — grain/pattern matching not modeled; treat as a cutting guide.`,
    );
  }

  return {
    pleatType: params.pleatType,
    numberOfPleats: N,
    adjustedPleatWidthCm: Pprime,
    foldDepthCm: D,
    fabricPerPleatCm: U + Pprime,
    totalPleatTakeUpCm: N * U,
    flatPleatedWidthCm: flat,
    skirtFabricLengthCm: skirtLen,
    skirtFabricWidthCm: skirtW,
    sideSeamTotalCm: 2 * params.seamAllowanceCm,
    waistbandFabricLengthCm: wbLen,
    waistbandFabricWidthCm: wbW,
    waistbandConstruction: params.waistbandConstruction,
    numberOfPanels,
    widthPerPanelCm,
    estimatedFabricPurchaseLengthCm: purchaseLen,
    totalFabricAreaCm2: area,
    formulaSteps: [
      `N = round(W/P) = round(${fmt(params.waistCm, 2)}/${fmt(params.desiredPleatWidthCm, 2)}) = ${N}`,
      `P' = W/N = ${fmt(Pprime, 2)} cm · D = ${fmt(D, 2)} cm · U = 2D = ${fmt(U, 2)} cm`,
      `${PLEAT_TYPE_LABELS[params.pleatType]}: flat width = W + 2ND = ${fmt(flat, 1)} cm`,
      `Skirt cut L = Ls+hem+Sa = ${fmt(skirtLen, 1)} cm · cut W = flat+2Sa = ${fmt(skirtW, 1)} cm`,
      `Waistband (${WAISTBAND_LABELS[params.waistbandConstruction]}): L=${fmt(wbLen, 1)} · W=${fmt(wbW, 1)} cm`,
    ],
    explanation: `${N} ${params.pleatType} pleats at ~${fmt(Pprime, 1)} cm visible. Skirt fabric ≈ ${fmt(skirtW, 1)} × ${fmt(skirtLen, 1)} cm; waistband ≈ ${fmt(wbLen, 1)} × ${fmt(wbW, 1)} cm.`,
    warnings,
  };
}

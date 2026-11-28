/**
 * Quilt backing/batting math — pure functions, cm base.
 *
 * Wr = Wq + 2O · Lr = Lq + 2O
 * Backing joins: T = 2S · N = max(1, ceil((Wr−T)/(B−T))) when B > T
 * Non-directional: compare standard (span Wr, cut Lr) vs rotated (span Lr, cut Wr)
 * Batting: same panel geometry labeled as strips; T=0 (no woven seam assumption)
 */

import type {
  CuttingLayout,
  LayoutResult,
  LengthUnit,
  PurchaseIncrement,
  QuiltFabricOrientation,
  QuiltFabricType,
  QuiltResult,
} from './types';

export const CM_PER_MM = 0.1;
export const CM_PER_M = 100;
export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;
export const CM_PER_YD = 91.44;

export function convertLengthToCm(value: number, unit: LengthUnit): number {
  if (unit === 'cm') return value;
  if (unit === 'mm') return value * CM_PER_MM;
  if (unit === 'm') return value * CM_PER_M;
  if (unit === 'in') return value * CM_PER_IN;
  if (unit === 'ft') return value * CM_PER_FT;
  return value * CM_PER_YD;
}

export function convertCmToLength(cm: number, unit: LengthUnit): number {
  if (unit === 'cm') return cm;
  if (unit === 'mm') return cm / CM_PER_MM;
  if (unit === 'm') return cm / CM_PER_M;
  if (unit === 'in') return cm / CM_PER_IN;
  if (unit === 'ft') return cm / CM_PER_FT;
  return cm / CM_PER_YD;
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

export function calculateRequiredQuiltWidth(
  quiltWidthCm: number,
  overhangCm: number,
): number {
  return quiltWidthCm + 2 * overhangCm;
}

export function calculateRequiredQuiltLength(
  quiltLengthCm: number,
  overhangCm: number,
): number {
  return quiltLengthCm + 2 * overhangCm;
}

/** T = 2S for backing; batting uses T = 0 in this model. */
export function seamLossPerJoin(
  seamAllowanceCm: number,
  fabricType: QuiltFabricType,
): number {
  if (fabricType === 'batting') return 0;
  return 2 * Math.max(0, seamAllowanceCm);
}

export function calculateJoinedPanelWidth(
  panelCount: number,
  boltWidthCm: number,
  seamLossCm: number,
): number {
  if (panelCount <= 0) return 0;
  return panelCount * boltWidthCm - (panelCount - 1) * seamLossCm;
}

/**
 * Smallest N ≥ 1 with N·B − (N−1)·T ≥ span.
 * When B ≤ T and span > B, infeasible (return large N guard).
 */
export function calculateFabricPanelCount(
  spanAcrossBoltCm: number,
  boltWidthCm: number,
  seamLossCm: number,
): number {
  if (boltWidthCm <= 0 || spanAcrossBoltCm <= 0) return 0;
  if (spanAcrossBoltCm <= boltWidthCm) return 1;
  if (boltWidthCm <= seamLossCm) {
    // Cannot gain width by joining — impossible under this model
    return 0;
  }
  const n = Math.ceil((spanAcrossBoltCm - seamLossCm) / (boltWidthCm - seamLossCm));
  return Math.max(1, n);
}

export function evaluateLayout(params: {
  spanAcrossBoltCm: number;
  cuttingLengthCm: number;
  boltWidthCm: number;
  seamLossCm: number;
  layout: CuttingLayout;
}): LayoutResult {
  const panelCount = calculateFabricPanelCount(
    params.spanAcrossBoltCm,
    params.boltWidthCm,
    params.seamLossCm,
  );
  const feasible = panelCount > 0;
  const assembled = feasible
    ? calculateJoinedPanelWidth(
        panelCount,
        params.boltWidthCm,
        params.seamLossCm,
      )
    : 0;
  const total = feasible ? panelCount * params.cuttingLengthCm : 0;
  return {
    layout: params.layout,
    cuttingLengthCm: params.cuttingLengthCm,
    spanAcrossBoltCm: params.spanAcrossBoltCm,
    panelCount,
    assembledWidthCm: assembled,
    totalFabricLengthCm: total,
    feasible:
      feasible && assembled + 1e-9 >= params.spanAcrossBoltCm,
  };
}

export function calculateDirectionalFabric(params: {
  requiredWidthCm: number;
  requiredLengthCm: number;
  boltWidthCm: number;
  seamLossCm: number;
}): LayoutResult {
  // Directional: width across bolt, length along bolt (no rotate)
  return evaluateLayout({
    spanAcrossBoltCm: params.requiredWidthCm,
    cuttingLengthCm: params.requiredLengthCm,
    boltWidthCm: params.boltWidthCm,
    seamLossCm: params.seamLossCm,
    layout: 'standard',
  });
}

export function calculateNonDirectionalFabric(params: {
  requiredWidthCm: number;
  requiredLengthCm: number;
  boltWidthCm: number;
  seamLossCm: number;
}): { best: LayoutResult; alternate: LayoutResult } {
  const standard = evaluateLayout({
    spanAcrossBoltCm: params.requiredWidthCm,
    cuttingLengthCm: params.requiredLengthCm,
    boltWidthCm: params.boltWidthCm,
    seamLossCm: params.seamLossCm,
    layout: 'standard',
  });
  const rotated = evaluateLayout({
    spanAcrossBoltCm: params.requiredLengthCm,
    cuttingLengthCm: params.requiredWidthCm,
    boltWidthCm: params.boltWidthCm,
    seamLossCm: params.seamLossCm,
    layout: 'rotated',
  });
  let best = standard;
  let alternate = rotated;
  if (!standard.feasible && rotated.feasible) {
    best = rotated;
    alternate = standard;
  } else if (standard.feasible && rotated.feasible) {
    if (rotated.totalFabricLengthCm < standard.totalFabricLengthCm - 1e-9) {
      best = rotated;
      alternate = standard;
    }
  } else if (!standard.feasible && !rotated.feasible) {
    // Prefer fewer panels / shorter if both infeasible — still report standard
    best = standard;
    alternate = rotated;
  }
  return { best, alternate };
}

export function calculateFabricArea(
  requiredWidthCm: number,
  requiredLengthCm: number,
): number {
  return requiredWidthCm * requiredLengthCm;
}

export function calculateFabricYardage(lengthCm: number): number {
  return lengthCm / CM_PER_YD;
}

export function roundFabricPurchaseLength(
  lengthCm: number,
  increment: PurchaseIncrement,
): number {
  if (increment === 'exact' || lengthCm <= 0) return lengthCm;
  if (increment === 'meter') {
    const m = lengthCm / CM_PER_M;
    return Math.ceil(m - 1e-12) * CM_PER_M;
  }
  const yd = lengthCm / CM_PER_YD;
  let step = 1;
  if (increment === 'eighth-yard') step = 1 / 8;
  else if (increment === 'quarter-yard') step = 1 / 4;
  else if (increment === 'half-yard') step = 1 / 2;
  const roundedYd = Math.ceil(yd / step - 1e-12) * step;
  return roundedYd * CM_PER_YD;
}

export function calculateQuiltResults(params: {
  fabricType: QuiltFabricType;
  quiltWidthCm: number;
  quiltLengthCm: number;
  boltWidthCm: number;
  fabricOrientation: QuiltFabricOrientation;
  overhangCm: number;
  seamAllowanceCm: number;
  purchaseIncrement: PurchaseIncrement;
}): QuiltResult {
  const Wr = calculateRequiredQuiltWidth(
    params.quiltWidthCm,
    params.overhangCm,
  );
  const Lr = calculateRequiredQuiltLength(
    params.quiltLengthCm,
    params.overhangCm,
  );
  const T = seamLossPerJoin(params.seamAllowanceCm, params.fabricType);

  let best: LayoutResult;
  let alternate: LayoutResult | null = null;

  if (params.fabricOrientation === 'directional') {
    best = calculateDirectionalFabric({
      requiredWidthCm: Wr,
      requiredLengthCm: Lr,
      boltWidthCm: params.boltWidthCm,
      seamLossCm: T,
    });
  } else {
    const both = calculateNonDirectionalFabric({
      requiredWidthCm: Wr,
      requiredLengthCm: Lr,
      boltWidthCm: params.boltWidthCm,
      seamLossCm: T,
    });
    best = both.best;
    alternate = both.alternate;
  }

  const area = calculateFabricArea(Wr, Lr);
  const total = best.totalFabricLengthCm;
  const purchase = roundFabricPurchaseLength(total, params.purchaseIncrement);
  const yards = calculateFabricYardage(total);
  const meters = total / CM_PER_M;

  const warnings: string[] = [];
  if (!best.feasible) {
    warnings.push(
      'Cannot cover the required span with this bolt width under the joining model — check width or orientation.',
    );
  }
  if (params.fabricType === 'batting' && best.panelCount > 1) {
    warnings.push(
      'Batting piecing estimate uses abutting strips (no woven seam loss). Join method depends on batting type — verify product guidance.',
    );
  }
  if (
    params.fabricType === 'backing' &&
    best.panelCount > 1 &&
    params.seamAllowanceCm <= 0
  ) {
    warnings.push(
      'Panel joins with 0 seam allowance assume edges meet with no take-up — unusual for woven backing.',
    );
  }
  if (
    alternate != null &&
    alternate.feasible &&
    best.feasible &&
    Math.abs(alternate.totalFabricLengthCm - best.totalFabricLengthCm) > 0.5
  ) {
    // informational only via savings
  }

  let savingsCm: number | null = null;
  if (
    alternate != null &&
    alternate.feasible &&
    best.feasible &&
    alternate.totalFabricLengthCm > best.totalFabricLengthCm
  ) {
    savingsCm = alternate.totalFabricLengthCm - best.totalFabricLengthCm;
  }

  const layer =
    params.fabricType === 'backing' ? 'backing' : 'batting';

  return {
    fabricType: params.fabricType,
    orientation: params.fabricOrientation,
    requiredWidthCm: Wr,
    requiredLengthCm: Lr,
    quiltWidthCm: params.quiltWidthCm,
    quiltLengthCm: params.quiltLengthCm,
    overhangCm: params.overhangCm,
    boltWidthCm: params.boltWidthCm,
    seamAllowanceCm: params.seamAllowanceCm,
    seamLossPerJoinCm: T,
    selectedLayout: best.layout,
    panelCount: best.panelCount,
    assembledWidthCm: best.assembledWidthCm,
    cuttingLengthPerPanelCm: best.cuttingLengthCm,
    totalFabricLengthCm: total,
    fabricYardageYd: yards,
    fabricMeters: meters,
    purchaseLengthCm: purchase,
    purchaseYards: purchase / CM_PER_YD,
    purchaseMeters: purchase / CM_PER_M,
    areaCm2: area,
    alternateLayout: alternate,
    savingsCm,
    formulaSteps: [
      `Wr = Wq+2O = ${fmt(Wr, 1)} cm · Lr = Lq+2O = ${fmt(Lr, 1)} cm`,
      params.fabricType === 'backing'
        ? `T = 2S = ${fmt(T, 2)} cm · N = ceil((span−T)/(B−T)) = ${best.panelCount}`
        : `Batting strips N = ${best.panelCount} (T = 0 abutting estimate)`,
      `Layout: ${best.layout} · cut ${fmt(best.cuttingLengthCm, 1)} cm × ${best.panelCount} → ${fmt(total, 1)} cm`,
      `Area Wr×Lr = ${fmt(area, 0)} cm² · ${fmt(yards, 2)} yd (${fmt(meters, 2)} m)`,
    ],
    explanation: `${best.panelCount} ${layer} panel${best.panelCount === 1 ? '' : 's'} (${best.layout}): buy ~${fmt(meters, 2)} m (${fmt(yards, 2)} yd) for ${fmt(Wr, 1)} × ${fmt(Lr, 1)} cm layer.`,
    warnings,
  };
}

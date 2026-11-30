/**
 * Pure hammock-hang engine — meters / newtons internally.
 * Symmetrical equal-anchor static model.
 */

import {
  MODEL_NOTE,
  type ForceUnit,
  type HammockHangResult,
  type LengthUnit,
  type MassUnit,
  type TensionCompareRow,
} from './types';

export const M_PER_MM = 0.001;
export const M_PER_CM = 0.01;
export const M_PER_IN = 0.0254;
export const M_PER_FT = 0.3048;
export const KG_PER_LB = 0.45359237;
export const G = 9.80665;
export const LBF_PER_N = 1 / 4.4482216152605;

export const COMPARE_ANGLES = [15, 20, 25, 30, 35, 40, 45] as const;

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * M_PER_MM;
    case 'cm':
      return value * M_PER_CM;
    case 'm':
      return value;
    case 'in':
      return value * M_PER_IN;
    case 'ft':
      return value * M_PER_FT;
    default:
      return NaN;
  }
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  if (!Number.isFinite(meters)) return NaN;
  switch (unit) {
    case 'mm':
      return meters / M_PER_MM;
    case 'cm':
      return meters / M_PER_CM;
    case 'm':
      return meters;
    case 'in':
      return meters / M_PER_IN;
    case 'ft':
      return meters / M_PER_FT;
    default:
      return NaN;
  }
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  return fromMeters(toMeters(value, from), to);
}

export function toKg(value: number, unit: MassUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'kg' ? value : value * KG_PER_LB;
}

export function fromKg(kg: number, unit: MassUnit): number {
  if (!Number.isFinite(kg)) return NaN;
  return unit === 'kg' ? kg : kg / KG_PER_LB;
}

export function weightForceN(massKg: number): number {
  return massKg * G;
}

export function fromNewtons(n: number, unit: ForceUnit): number {
  if (!Number.isFinite(n)) return NaN;
  return unit === 'N' ? n : n * LBF_PER_N;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function ridgelineRatio(
  ridgelineM: number,
  hammockLengthM: number
): number {
  if (hammockLengthM <= 0) return NaN;
  return ridgelineM / hammockLengthM;
}

/**
 * Estimated vertical sag from ridgeline attachment points to lowest fabric point.
 * Half-chord model: √((L/2)² − (R/2)²) when L > R.
 */
export function estimatedSagOffsetM(
  hammockLengthM: number,
  ridgelineM: number
): number {
  if (hammockLengthM <= 0 || ridgelineM <= 0) return NaN;
  if (ridgelineM >= hammockLengthM) return 0;
  const halfL = hammockLengthM / 2;
  const halfR = ridgelineM / 2;
  const under = halfL * halfL - halfR * halfR;
  if (under < 0) return NaN;
  return Math.sqrt(under);
}

export function horizontalSuspensionM(
  anchorSpacingM: number,
  ridgelineM: number
): number {
  return (anchorSpacingM - ridgelineM) / 2;
}

export function suspensionLengthM(
  horizontalM: number,
  angleDeg: number
): number {
  const cos = Math.cos(degToRad(angleDeg));
  if (cos <= 0) return NaN;
  return horizontalM / cos;
}

export function suspensionVerticalDropM(
  horizontalM: number,
  angleDeg: number
): number {
  return horizontalM * Math.tan(degToRad(angleDeg));
}

export function suspensionTensionN(
  weightForceNValue: number,
  angleDeg: number
): number {
  const sin = Math.sin(degToRad(angleDeg));
  if (sin <= 0) return NaN;
  return weightForceNValue / (2 * sin);
}

export function tensionCompareTable(
  weightForceNValue: number
): TensionCompareRow[] {
  return COMPARE_ANGLES.map((angleDeg) => ({
    angleDeg,
    tensionN: suspensionTensionN(weightForceNValue, angleDeg),
  }));
}

export function calculateHammockHang(args: {
  anchorSpacingM: number;
  preferredSitHeightM: number;
  massKg: number;
  hammockLengthM: number;
  ridgelineM: number;
  hangAngleDeg: number;
}): HammockHangResult {
  const warnings: string[] = [];
  const assumptions = [
    'Equal anchor heights and centered occupant (symmetrical).',
    'Hang angle measured from horizontal on each suspension line.',
    'Sag offset = √((L/2)² − (R/2)²) from ridgeline to lowest point.',
    'Static tension only — no dynamic / shock load factor.',
  ];

  const ratio = ridgelineRatio(args.ridgelineM, args.hammockLengthM);
  const ratioPct = ratio * 100;
  const horizontal = horizontalSuspensionM(
    args.anchorSpacingM,
    args.ridgelineM
  );
  const geometryValid =
    args.anchorSpacingM > args.ridgelineM && horizontal > 0;

  if (!geometryValid) {
    warnings.push(
      'Anchor spacing must exceed ridgeline length for this symmetrical model.'
    );
  }
  if (args.ridgelineM >= args.hammockLengthM) {
    warnings.push(
      'Ridgeline is not shorter than hammock length — sag offset is modeled as zero.'
    );
  }
  if (args.hangAngleDeg < 15 || args.hangAngleDeg > 45) {
    warnings.push(
      'Angles far from ~30° are allowed computationally but may be uncomfortable or high-tension.'
    );
  }

  const sag = estimatedSagOffsetM(args.hammockLengthM, args.ridgelineM);
  const drop = geometryValid
    ? suspensionVerticalDropM(horizontal, args.hangAngleDeg)
    : NaN;
  const suspLen = geometryValid
    ? suspensionLengthM(horizontal, args.hangAngleDeg)
    : NaN;
  const anchorHeight = geometryValid
    ? args.preferredSitHeightM + sag + drop
    : NaN;

  const W = weightForceN(args.massKg);
  const tension = geometryValid
    ? suspensionTensionN(W, args.hangAngleDeg)
    : NaN;
  const verticalPerSide = W / 2;

  if (geometryValid && args.preferredSitHeightM + sag < 0.15) {
    warnings.push(
      'Very low clearance — check ground obstacles and swing clearance.'
    );
  }

  return {
    ridgelineRatio: roundN(ratio, 8),
    ridgelineRatioPct: roundN(ratioPct, 6),
    horizontalSuspensionM: roundN(horizontal, 8),
    suspensionLengthM: roundN(suspLen, 8),
    suspensionVerticalDropM: roundN(drop, 8),
    estimatedSagOffsetM: roundN(sag, 8),
    anchorHeightM: roundN(anchorHeight, 8),
    estimatedSitHeightM: roundN(args.preferredSitHeightM, 8),
    weightForceN: roundN(W, 8),
    suspensionTensionN: roundN(tension, 8),
    verticalLoadPerSideN: roundN(verticalPerSide, 8),
    hangAngleDeg: args.hangAngleDeg,
    geometryValid,
    tensionCompare: tensionCompareTable(W).map((r) => ({
      angleDeg: r.angleDeg,
      tensionN: roundN(r.tensionN, 8),
    })),
    modelNote: MODEL_NOTE,
    warnings,
    assumptions,
  };
}

export function formatLength(
  meters: number,
  unit: LengthUnit,
  digits = 2
): string {
  if (!Number.isFinite(meters)) return '—';
  return `${roundN(fromMeters(meters, unit), digits)} ${unit}`;
}

export function formatForce(
  newtons: number,
  unit: ForceUnit,
  digits = 1
): string {
  if (!Number.isFinite(newtons)) return '—';
  return `${roundN(fromNewtons(newtons, unit), digits)} ${unit}`;
}

export function formatResultSummary(
  result: HammockHangResult,
  lengthUnit: LengthUnit,
  forceUnit: ForceUnit,
  pageUrl: string
): string {
  const lines = [
    'Hammock Hang Calculator',
    'Omega Calculators',
    '',
    `Anchor height: ${formatLength(result.anchorHeightM, lengthUnit)}`,
    `Suspension length / side: ${formatLength(result.suspensionLengthM, lengthUnit)}`,
    `Horizontal span / side: ${formatLength(result.horizontalSuspensionM, lengthUnit)}`,
    `Vertical drop: ${formatLength(result.suspensionVerticalDropM, lengthUnit)}`,
    `Sag offset (est.): ${formatLength(result.estimatedSagOffsetM, lengthUnit)}`,
    `Preferred sit height: ${formatLength(result.estimatedSitHeightM, lengthUnit)}`,
    `Ridgeline ratio: ${roundN(result.ridgelineRatioPct, 1)}%`,
    `Hang angle: ${result.hangAngleDeg}°`,
    `Tension / side (static): ${formatForce(result.suspensionTensionN, forceUnit)}`,
    `Vertical load / side: ${formatForce(result.verticalLoadPerSideN, forceUnit)}`,
    '',
    result.modelNote,
    '',
    pageUrl,
  ];
  return lines.join('\n');
}

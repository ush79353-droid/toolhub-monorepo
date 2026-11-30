/**
 * Quilt binding math — pure functions, inches base.
 *
 * P = 2(W+L) · Lb = P+A
 * Straight: N = max(1, ceil((Lb−J)/(F−J))); Fl = N·S
 * Bias continuous: Ab=Lb·S; D0=√Ab; Dcut=D0·1.15; buy length ≥ Dcut if bolt ≥ Dcut
 * Bias individual: Lstrip≈F·√2−J; N=ceil(Lb/Lstrip); Fl≈N·S·√2
 */

import {
  CONTINUOUS_BIAS_WASTE_FACTOR,
  type BiasCuttingMethod,
  type BindingType,
  type LengthUnit,
  type PurchaseIncrement,
  type QuiltBindingResult,
} from './types';

export const INCH_TO_CM = 2.54;
export const FOOT_TO_INCH = 12;
export const YARD_TO_INCH = 36;
export const METER_TO_CM = 100;
export const CM_PER_MM = 0.1;

export function convertLengthToInches(value: number, unit: LengthUnit): number {
  if (unit === 'in') return value;
  if (unit === 'ft') return value * FOOT_TO_INCH;
  if (unit === 'yd') return value * YARD_TO_INCH;
  if (unit === 'cm') return value / INCH_TO_CM;
  if (unit === 'mm') return value / (INCH_TO_CM * 10);
  // m
  return (value * METER_TO_CM) / INCH_TO_CM;
}

export function convertInchesToLength(inches: number, unit: LengthUnit): number {
  if (unit === 'in') return inches;
  if (unit === 'ft') return inches / FOOT_TO_INCH;
  if (unit === 'yd') return inches / YARD_TO_INCH;
  if (unit === 'cm') return inches * INCH_TO_CM;
  if (unit === 'mm') return inches * INCH_TO_CM * 10;
  return (inches * INCH_TO_CM) / METER_TO_CM;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertInchesToLength(convertLengthToInches(value, from), to);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  inches: number,
  unit: LengthUnit,
  digits = 2,
): string {
  return `${fmt(convertInchesToLength(inches, unit), digits)} ${unit}`;
}

export function calculateQuiltPerimeter(
  widthIn: number,
  lengthIn: number,
): number {
  return 2 * (widthIn + lengthIn);
}

export function calculateBindingLength(
  perimeterIn: number,
  allowanceIn: number,
): number {
  return perimeterIn + Math.max(0, allowanceIn);
}

export function calculateUsableJoinedStripLength(
  fabricWidthIn: number,
  joiningLossIn: number,
): number {
  return fabricWidthIn - joiningLossIn;
}

/**
 * Smallest N with N·F − (N−1)·J ≥ Lb when F > J.
 */
export function calculateStraightStripCount(
  bindingLengthIn: number,
  fabricWidthIn: number,
  joiningLossIn: number,
): number {
  if (fabricWidthIn <= 0 || bindingLengthIn <= 0) return 0;
  if (bindingLengthIn <= fabricWidthIn) return 1;
  if (fabricWidthIn <= joiningLossIn) return 0;
  const n = Math.ceil(
    (bindingLengthIn - joiningLossIn) /
      (fabricWidthIn - joiningLossIn),
  );
  return Math.max(1, n);
}

export function calculateAssembledStripLength(
  stripCount: number,
  fabricWidthIn: number,
  joiningLossIn: number,
): number {
  if (stripCount <= 0) return 0;
  return stripCount * fabricWidthIn - (stripCount - 1) * joiningLossIn;
}

export function calculateStraightFabricLength(
  stripCount: number,
  stripWidthIn: number,
): number {
  return stripCount * stripWidthIn;
}

export function calculateStraightFabricYardage(fabricLengthIn: number): number {
  return fabricLengthIn / YARD_TO_INCH;
}

export function calculateBiasStripArea(
  bindingLengthIn: number,
  stripWidthIn: number,
): number {
  return bindingLengthIn * stripWidthIn;
}

export function calculateBiasTheoreticalSquare(areaIn2: number): number {
  if (areaIn2 <= 0) return 0;
  return Math.sqrt(areaIn2);
}

/** Cutting square with documented continuous-bias waste factor. */
export function calculateContinuousBiasSquare(
  bindingLengthIn: number,
  stripWidthIn: number,
  wasteFactor = CONTINUOUS_BIAS_WASTE_FACTOR,
): { theoreticalAreaIn2: number; theoreticalSquareIn: number; cuttingSquareIn: number } {
  const theoreticalAreaIn2 = calculateBiasStripArea(
    bindingLengthIn,
    stripWidthIn,
  );
  const theoreticalSquareIn = calculateBiasTheoreticalSquare(theoreticalAreaIn2);
  return {
    theoreticalAreaIn2,
    theoreticalSquareIn,
    cuttingSquareIn: theoreticalSquareIn * wasteFactor,
  };
}

/**
 * Individual 45° strips across WOF: usable length ≈ F·√2 − J.
 * Fabric depth along grain ≈ N · S · √2 (parallelogram band height).
 */
export function calculateIndividualBiasStrips(params: {
  bindingLengthIn: number;
  fabricWidthIn: number;
  stripWidthIn: number;
  joiningLossIn: number;
}): {
  numberOfStrips: number;
  usablePerStripIn: number;
  fabricLengthIn: number;
  assembledLengthIn: number;
} {
  const sqrt2 = Math.SQRT2;
  const usable = params.fabricWidthIn * sqrt2 - params.joiningLossIn;
  if (usable <= 0) {
    return {
      numberOfStrips: 0,
      usablePerStripIn: usable,
      fabricLengthIn: 0,
      assembledLengthIn: 0,
    };
  }
  const n = Math.max(1, Math.ceil(params.bindingLengthIn / usable));
  return {
    numberOfStrips: n,
    usablePerStripIn: usable,
    fabricLengthIn: n * params.stripWidthIn * sqrt2,
    assembledLengthIn: n * usable,
  };
}

export function calculateFabricPurchaseQuantity(
  yardage: number,
  increment: PurchaseIncrement,
): number {
  if (increment === 'exact' || yardage <= 0) return yardage;
  let step = 1;
  if (increment === 'eighth-yard') step = 1 / 8;
  else if (increment === 'quarter-yard') step = 1 / 4;
  else if (increment === 'half-yard') step = 1 / 2;
  return Math.ceil(yardage / step - 1e-12) * step;
}

export function calculateQuiltBinding(params: {
  quiltWidthIn: number;
  quiltLengthIn: number;
  stripWidthIn: number;
  fabricWidthIn: number;
  bindingType: BindingType;
  additionalAllowanceIn: number;
  joiningLossIn: number;
  biasCuttingMethod: BiasCuttingMethod;
  purchaseIncrement: PurchaseIncrement;
}): QuiltBindingResult {
  const perimeterIn = calculateQuiltPerimeter(
    params.quiltWidthIn,
    params.quiltLengthIn,
  );
  const requiredBindingLengthIn = calculateBindingLength(
    perimeterIn,
    params.additionalAllowanceIn,
  );

  const warnings: string[] = [];
  let numberOfStrips: number | null = null;
  let assembledLengthIn: number | null = null;
  let fabricLengthIn = 0;
  let biasTheoreticalAreaIn2: number | null = null;
  let biasTheoreticalSquareIn: number | null = null;
  let biasCuttingSquareIn: number | null = null;
  let biasMethod: BiasCuttingMethod | null = null;

  if (params.bindingType === 'straight') {
    numberOfStrips = calculateStraightStripCount(
      requiredBindingLengthIn,
      params.fabricWidthIn,
      params.joiningLossIn,
    );
    if (numberOfStrips === 0) {
      warnings.push(
        'Cannot assemble enough binding with this fabric width and joining loss.',
      );
    } else {
      assembledLengthIn = calculateAssembledStripLength(
        numberOfStrips,
        params.fabricWidthIn,
        params.joiningLossIn,
      );
      fabricLengthIn = calculateStraightFabricLength(
        numberOfStrips,
        params.stripWidthIn,
      );
    }
  } else {
    biasMethod = params.biasCuttingMethod;
    const area = calculateContinuousBiasSquare(
      requiredBindingLengthIn,
      params.stripWidthIn,
    );
    biasTheoreticalAreaIn2 = area.theoreticalAreaIn2;
    biasTheoreticalSquareIn = area.theoreticalSquareIn;

    if (params.biasCuttingMethod === 'continuous') {
      biasCuttingSquareIn = area.cuttingSquareIn;
      fabricLengthIn = area.cuttingSquareIn;
      if (params.fabricWidthIn + 1e-9 < area.cuttingSquareIn) {
        warnings.push(
          `Continuous bias cutting square (~${fmt(area.cuttingSquareIn, 1)} in) exceeds fabric width — buy a square piece or wider fabric; estimate assumes a square of side Dcut.`,
        );
      }
      warnings.push(
        `Continuous bias uses Dcut = √(Lb·S)×${CONTINUOUS_BIAS_WASTE_FACTOR} — a documented estimate, not a guarantee for every tube method.`,
      );
    } else {
      const ind = calculateIndividualBiasStrips({
        bindingLengthIn: requiredBindingLengthIn,
        fabricWidthIn: params.fabricWidthIn,
        stripWidthIn: params.stripWidthIn,
        joiningLossIn: params.joiningLossIn,
      });
      numberOfStrips = ind.numberOfStrips;
      assembledLengthIn = ind.assembledLengthIn;
      fabricLengthIn = ind.fabricLengthIn;
      if (ind.numberOfStrips === 0) {
        warnings.push(
          'Individual bias strips: usable diagonal length is non-positive with this width/join loss.',
        );
      }
      warnings.push(
        'Individual bias: usable strip ≈ F·√2 − J; fabric depth ≈ N·S·√2 (45° estimate).',
      );
    }
  }

  const fabricYardageYd = calculateStraightFabricYardage(fabricLengthIn);
  const purchaseYardageYd = calculateFabricPurchaseQuantity(
    fabricYardageYd,
    params.purchaseIncrement,
  );
  const purchaseLengthIn = purchaseYardageYd * YARD_TO_INCH;

  const formulaSteps: string[] = [
    `P = 2(W+L) = ${fmt(perimeterIn, 2)} in`,
    `Lb = P+A = ${fmt(requiredBindingLengthIn, 2)} in`,
  ];

  if (params.bindingType === 'straight') {
    formulaSteps.push(
      `N = ceil((Lb−J)/(F−J)) = ${numberOfStrips ?? '—'} · Fl = N·S = ${fmt(fabricLengthIn, 2)} in`,
    );
  } else if (params.biasCuttingMethod === 'continuous') {
    formulaSteps.push(
      `Ab = Lb·S = ${fmt(biasTheoreticalAreaIn2 ?? 0, 1)} in² · D0 = ${fmt(biasTheoreticalSquareIn ?? 0, 2)} · Dcut = ${fmt(biasCuttingSquareIn ?? 0, 2)} in`,
    );
  } else {
    formulaSteps.push(
      `Bias strips N = ${numberOfStrips ?? '—'} · Fl ≈ N·S·√2 = ${fmt(fabricLengthIn, 2)} in`,
    );
  }
  formulaSteps.push(
    `Yardage = ${fmt(fabricYardageYd, 4)} yd · purchase ${fmt(purchaseYardageYd, 4)} yd`,
  );

  const explanation =
    params.bindingType === 'straight'
      ? `Your quilt measures ${fmt(params.quiltWidthIn, 1)} × ${fmt(params.quiltLengthIn, 1)} in (perimeter ${fmt(perimeterIn, 1)} in). With ${fmt(params.additionalAllowanceIn, 1)} in allowance you need ${fmt(requiredBindingLengthIn, 1)} in of binding. Using ${fmt(params.fabricWidthIn, 1)}-in fabric and ${fmt(params.stripWidthIn, 2)}-in strips, you need ${numberOfStrips ?? '—'} strips (~${fmt(fabricYardageYd, 2)} yd before rounding).`
      : params.biasCuttingMethod === 'continuous'
        ? `Perimeter ${fmt(perimeterIn, 1)} in + allowance → ${fmt(requiredBindingLengthIn, 1)} in bias. Theoretical area ${fmt(biasTheoreticalAreaIn2 ?? 0, 0)} in² (√ ≈ ${fmt(biasTheoreticalSquareIn ?? 0, 1)} in); recommended continuous cutting square ≈ ${fmt(biasCuttingSquareIn ?? 0, 1)} in (~${fmt(fabricYardageYd, 2)} yd).`
        : `Perimeter ${fmt(perimeterIn, 1)} in → ${fmt(requiredBindingLengthIn, 1)} in bias via ${numberOfStrips ?? '—'} diagonal strips (~${fmt(fabricYardageYd, 2)} yd fabric depth estimate).`;

  return {
    bindingType: params.bindingType,
    perimeterIn,
    allowanceIn: params.additionalAllowanceIn,
    requiredBindingLengthIn,
    stripWidthIn: params.stripWidthIn,
    fabricWidthIn: params.fabricWidthIn,
    joiningLossIn: params.joiningLossIn,
    numberOfStrips,
    assembledLengthIn,
    fabricLengthIn,
    fabricYardageYd,
    purchaseYardageYd,
    purchaseLengthIn,
    biasTheoreticalAreaIn2,
    biasTheoreticalSquareIn,
    biasCuttingSquareIn,
    biasMethod,
    formulaSteps,
    explanation,
    warnings,
  };
}

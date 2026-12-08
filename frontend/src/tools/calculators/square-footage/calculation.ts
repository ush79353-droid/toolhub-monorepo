/**
 * Square footage — nine independent shape area formulas (m² base).
 */

import {
  SHAPE_LABELS,
  DISCLAIMER,
  MODEL_NOTE,
  type ShapeFields,
  type ShapeId,
  type ShapeResult,
} from './types';
import {
  areaSymbol,
  convertSquareMetersTo,
  formatAreaNumber,
  formatMoney,
  normalizeLengthToMeters,
  type AreaUnit,
  type LengthUnit,
} from './units';

export function calculateRectangleArea(lengthM: number, widthM: number): number {
  return lengthM * widthM;
}

export function calculateRectangleBorderArea(
  lengthM: number,
  widthM: number,
  borderM: number,
): number {
  const innerL = lengthM - 2 * borderM;
  const innerW = widthM - 2 * borderM;
  if (!(innerL > 0) || !(innerW > 0)) {
    throw new Error('Border width is too large for the outer dimensions.');
  }
  return lengthM * widthM - innerL * innerW;
}

export function calculateCircleArea(diameterM: number): number {
  return (Math.PI * diameterM * diameterM) / 4;
}

export function calculateRingArea(
  outerDiameterM: number,
  borderM: number,
): number {
  const R = outerDiameterM / 2;
  if (!(borderM > 0) || !(borderM < R)) {
    throw new Error('Border width must be greater than 0 and less than the outer radius.');
  }
  const r = R - borderM;
  return Math.PI * (R * R - r * r);
}

export function calculateTriangleHeronArea(
  a: number,
  b: number,
  c: number,
): number {
  if (!(a > 0) || !(b > 0) || !(c > 0)) {
    throw new Error('All edges must be positive.');
  }
  if (!(a + b > c) || !(a + c > b) || !(b + c > a)) {
    throw new Error('Edges do not satisfy the triangle inequality.');
  }
  const s = (a + b + c) / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  if (!Number.isFinite(area) || area <= 0) {
    throw new Error('Edges do not form a valid triangle.');
  }
  return area;
}

export function calculateTriangleBaseHeightArea(
  baseM: number,
  heightM: number,
): number {
  return 0.5 * baseM * heightM;
}

export function calculateTrapezoidArea(
  base1M: number,
  base2M: number,
  heightM: number,
): number {
  return ((base1M + base2M) / 2) * heightM;
}

export function calculateSectorArea(
  radiusM: number,
  angle: number,
  angleUnit: 'deg' | 'rad',
): number {
  if (!(radiusM > 0) || !(angle > 0)) {
    throw new Error('Radius and angle must be positive.');
  }
  if (angleUnit === 'deg') {
    if (angle > 360) throw new Error('Angle must not exceed 360 degrees.');
    return (angle / 360) * Math.PI * radiusM * radiusM;
  }
  if (angle > 2 * Math.PI + 1e-12) {
    throw new Error('Angle must not exceed 2π radians.');
  }
  return 0.5 * radiusM * radiusM * angle;
}

export function calculateParallelogramArea(
  baseM: number,
  heightM: number,
): number {
  return baseM * heightM;
}

export function calculateTotalArea(areaM2: number, quantity: number): number {
  return areaM2 * quantity;
}

export function calculateEstimatedCost(
  totalAreaM2: number,
  price: number,
  priceUnit: AreaUnit,
): number {
  const areaInPriceUnit = convertSquareMetersTo(totalAreaM2, priceUnit);
  return areaInPriceUnit * price;
}

function len(value: string, unit: LengthUnit): number {
  return normalizeLengthToMeters(Number(value), unit);
}

function formulaFor(shape: ShapeId): string {
  switch (shape) {
    case 'rectangle':
      return 'A = L × W';
    case 'rectangleBorder':
      return 'A = L×W − (L−2B)×(W−2B)';
    case 'circle':
      return 'A = π D² / 4';
    case 'ring':
      return 'A = π (R² − r²)';
    case 'triangleEdges':
      return 'A = √[s(s−a)(s−b)(s−c)]';
    case 'triangleBase':
      return 'A = ½ × b × h';
    case 'trapezoid':
      return 'A = ½ (b₁ + b₂) × h';
    case 'sector':
      return 'A = (θ/360) π r²  or  ½ r² θ';
    case 'parallelogram':
      return 'A = b × h';
  }
}

export function calculateShapeAreaM2(
  shape: ShapeId,
  fields: ShapeFields,
): number {
  const u = fields.lengthUnit;
  switch (shape) {
    case 'rectangle':
      return calculateRectangleArea(len(fields.length, u), len(fields.width, u));
    case 'rectangleBorder':
      return calculateRectangleBorderArea(
        len(fields.length, u),
        len(fields.width, u),
        len(fields.border, u),
      );
    case 'circle':
      return calculateCircleArea(len(fields.diameter, u));
    case 'ring':
      return calculateRingArea(
        len(fields.outerDiameter, u),
        len(fields.border, u),
      );
    case 'triangleEdges':
      return calculateTriangleHeronArea(
        len(fields.edgeA, u),
        len(fields.edgeB, u),
        len(fields.edgeC, u),
      );
    case 'triangleBase':
      return calculateTriangleBaseHeightArea(
        len(fields.base, u),
        len(fields.height, u),
      );
    case 'trapezoid':
      return calculateTrapezoidArea(
        len(fields.base1, u),
        len(fields.base2, u),
        len(fields.height, u),
      );
    case 'sector':
      return calculateSectorArea(
        len(fields.radius, u),
        Number(fields.angle),
        fields.angleUnit,
      );
    case 'parallelogram':
      return calculateParallelogramArea(
        len(fields.base, u),
        len(fields.height, u),
      );
  }
}

export function buildShapeResult(
  shape: ShapeId,
  fields: ShapeFields,
): ShapeResult {
  const areaM2 = calculateShapeAreaM2(shape, fields);
  const quantity = Number(fields.quantity);
  const totalAreaM2 = calculateTotalArea(areaM2, quantity);
  const resultUnit = fields.resultUnit;
  const perItemDisplay = convertSquareMetersTo(areaM2, resultUnit);
  const totalDisplay = convertSquareMetersTo(totalAreaM2, resultUnit);
  const areaFt2 = convertSquareMetersTo(totalAreaM2, 'ft2');
  const areaYd2 = convertSquareMetersTo(totalAreaM2, 'yd2');

  let estimatedCost: number | null = null;
  if (fields.price.trim() !== '') {
    const price = Number(fields.price);
    if (Number.isFinite(price) && price >= 0) {
      estimatedCost = calculateEstimatedCost(
        totalAreaM2,
        price,
        fields.priceUnit,
      );
    }
  }

  const sym = areaSymbol(resultUnit);
  const shapeLabel = SHAPE_LABELS[shape];
  const formula = formulaFor(shape);
  const primaryValue = `${formatAreaNumber(totalDisplay)} ${sym}`;

  const breakdown = [
    `Shape: ${shapeLabel}`,
    `Formula: ${formula}`,
    `Area per item: ${formatAreaNumber(perItemDisplay)} ${sym}`,
    `Quantity: ${quantity}`,
    `Total area: ${formatAreaNumber(totalDisplay)} ${sym}`,
    `Total (m²): ${formatAreaNumber(totalAreaM2)}`,
    `Total (ft²): ${formatAreaNumber(areaFt2)}`,
    `Total (yd²): ${formatAreaNumber(areaYd2)}`,
    estimatedCost != null
      ? `Estimated cost: ${formatMoney(estimatedCost)}`
      : 'Estimated cost: —',
  ].join('\n');

  return {
    shapeId: shape,
    shapeLabel,
    formula,
    areaM2,
    areaPerItem: perItemDisplay,
    areaPerItemUnit: resultUnit,
    quantity,
    totalAreaM2,
    totalInResultUnit: totalDisplay,
    resultUnit,
    areaFt2,
    areaYd2,
    estimatedCost,
    priceUnit: estimatedCost != null ? fields.priceUnit : null,
    primaryLabel: 'Total Area',
    primaryValue,
    breakdown,
    summaryText: [
      `Square Footage Calculator — ${shapeLabel}`,
      '',
      breakdown,
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}

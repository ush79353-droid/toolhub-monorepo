/**
 * Carpet area and cost (Omni construction carpet calculator).
 *
 * rectangle: L × W
 * circle:    π r²
 * ellipse:   π × A × B   (A, B = semi-axes per Omni)
 * pentagon:  side² × √(25 + 10√5) / 4
 * hexagon:   (3/2) × √3 × side²
 * other:     user-supplied area
 *
 * cost = area × price per unit area
 *
 * Source: https://www.omnicalculator.com/construction/carpet
 */

import type { AreaUnit, CarpetResult, CarpetShape, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Omni carpet areas: rectangle L×W; circle πr²; ellipse πAB (semi-axes); regular pentagon/hexagon side formulas; cost = area × unit price.';

export const DISCLAIMER =
  'Educational estimate. Carpet rolls and seams often need extra material; Omni suggests buying ~10% more. Confirm with your supplier.';

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return value;
    case 'cm':
      return value / 100;
    case 'mm':
      return value / 1000;
    case 'ft':
      return value * 0.3048;
    case 'in':
      return value * 0.0254;
    case 'yd':
      return value * 0.9144;
    default:
      throw new Error('Invalid length unit');
  }
}

export function areaToM2(value: number, unit: AreaUnit): number {
  switch (unit) {
    case 'm2':
      return value;
    case 'ft2':
      return value * 0.09290304;
    case 'yd2':
      return value * 0.83612736;
    default:
      throw new Error('Invalid area unit');
  }
}

export function m2ToArea(valueM2: number, unit: AreaUnit): number {
  switch (unit) {
    case 'm2':
      return valueM2;
    case 'ft2':
      return valueM2 / 0.09290304;
    case 'yd2':
      return valueM2 / 0.83612736;
    default:
      throw new Error('Invalid area unit');
  }
}

export function regularPentagonArea(sideM: number): number {
  return (sideM * sideM * Math.sqrt(25 + 10 * Math.sqrt(5))) / 4;
}

export function regularHexagonArea(sideM: number): number {
  return (3 / 2) * Math.sqrt(3) * sideM * sideM;
}

export function carpetAreaM2(input: {
  shape: CarpetShape;
  lengthM?: number;
  widthM?: number;
  radiusM?: number;
  axisAM?: number;
  axisBM?: number;
  sideM?: number;
  areaM2?: number;
}): number {
  switch (input.shape) {
    case 'rectangle': {
      const L = input.lengthM!;
      const W = input.widthM!;
      if (!(L > 0) || !(W > 0)) throw new Error('Length and width must be positive');
      return L * W;
    }
    case 'circle': {
      const r = input.radiusM!;
      if (!(r > 0)) throw new Error('Radius must be positive');
      return Math.PI * r * r;
    }
    case 'ellipse': {
      const a = input.axisAM!;
      const b = input.axisBM!;
      if (!(a > 0) || !(b > 0)) throw new Error('Ellipse axes must be positive');
      return Math.PI * a * b;
    }
    case 'pentagon': {
      const s = input.sideM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      return regularPentagonArea(s);
    }
    case 'hexagon': {
      const s = input.sideM!;
      if (!(s > 0)) throw new Error('Side must be positive');
      return regularHexagonArea(s);
    }
    case 'other': {
      const a = input.areaM2!;
      if (!(a > 0)) throw new Error('Carpet area must be positive');
      return a;
    }
    default:
      throw new Error('Unsupported carpet shape');
  }
}

export function calculateCarpet(input: {
  shape: CarpetShape;
  lengthM?: number;
  widthM?: number;
  radiusM?: number;
  axisAM?: number;
  axisBM?: number;
  sideM?: number;
  areaM2?: number;
  pricePerArea: number;
  priceAreaUnit: AreaUnit;
  displayAreaUnit: AreaUnit;
}): CarpetResult {
  if (!(input.pricePerArea >= 0) || !Number.isFinite(input.pricePerArea)) {
    throw new Error('Price must be non-negative');
  }
  const areaM2 = carpetAreaM2(input);
  const pricePerM2 = input.pricePerArea / areaToM2(1, input.priceAreaUnit);
  const cost = areaM2 * pricePerM2;
  const areaDisplay = m2ToArea(areaM2, input.displayAreaUnit);

  return {
    areaM2: Math.round(areaM2 * 1000) / 1000,
    areaDisplay: Math.round(areaDisplay * 1000) / 1000,
    areaUnit: input.displayAreaUnit,
    pricePerM2: Math.round(pricePerM2 * 1000) / 1000,
    cost: Math.round(cost * 100) / 100,
    interpretation: `Carpet area ${areaM2.toFixed(3)} m²; cost PKR ${cost.toFixed(2)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

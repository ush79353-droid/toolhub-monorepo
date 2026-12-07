/**
 * Square feet ↔ cubic yards (Omni ft2-yd3).
 * volume_yd3 = area_ft2 × depth_in / 324
 * area = volume × 324 / depth
 * depth = volume × 324 / area
 * Source: https://www.omnicalculator.com/construction/ft2-yd3
 * Example: 54 ft² × 6 in → 1 yd³
 */

import type { Ft2Yd3Result } from './types';

export const SOURCE_NOTE =
  'Omni ft²→yd³: V = area×depth_in/324; solve any missing quantity.';

export const DISCLAIMER =
  'Educational area-depth-volume conversion. Add waste separately for orders.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFt2Yd3(input: {
  areaFt2?: number;
  depthIn?: number;
  volumeYd3?: number;
}): Ft2Yd3Result {
  const hasA = input.areaFt2 !== undefined;
  const hasD = input.depthIn !== undefined;
  const hasV = input.volumeYd3 !== undefined;
  if (Number(hasA) + Number(hasD) + Number(hasV) < 2) {
    throw new Error('Enter any two of area, depth, and volume.');
  }

  let areaFt2: number;
  let depthIn: number;
  let volumeYd3: number;
  let solvedField: Ft2Yd3Result['solvedField'];

  if (hasA && hasD && !hasV) {
    areaFt2 = input.areaFt2!;
    depthIn = input.depthIn!;
    if (!(areaFt2 > 0) || !(depthIn > 0)) {
      throw new Error('Area and depth must be positive.');
    }
    volumeYd3 = (areaFt2 * depthIn) / 324;
    solvedField = 'volumeYd3';
  } else if (hasV && hasD && !hasA) {
    volumeYd3 = input.volumeYd3!;
    depthIn = input.depthIn!;
    if (!(volumeYd3 > 0) || !(depthIn > 0)) {
      throw new Error('Volume and depth must be positive.');
    }
    areaFt2 = (volumeYd3 * 324) / depthIn;
    solvedField = 'areaFt2';
  } else if (hasV && hasA && !hasD) {
    volumeYd3 = input.volumeYd3!;
    areaFt2 = input.areaFt2!;
    if (!(volumeYd3 > 0) || !(areaFt2 > 0)) {
      throw new Error('Volume and area must be positive.');
    }
    depthIn = (volumeYd3 * 324) / areaFt2;
    solvedField = 'depthIn';
  } else {
    areaFt2 = input.areaFt2!;
    depthIn = input.depthIn!;
    volumeYd3 = input.volumeYd3!;
    const expected = (areaFt2 * depthIn) / 324;
    if (Math.abs(expected - volumeYd3) > Math.max(1e-6, Math.abs(expected) * 1e-6)) {
      throw new Error('Entered values are inconsistent with V=A×d/324.');
    }
    solvedField = 'volumeYd3';
  }

  return {
    areaFt2: round(areaFt2, 6),
    depthIn: round(depthIn, 6),
    volumeYd3: round(volumeYd3, 6),
    solvedField,
    interpretation: `${round(areaFt2, 2)} ft² × ${round(depthIn, 2)} in = ${round(volumeYd3, 4)} cu yd.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

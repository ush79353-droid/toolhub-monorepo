/**
 * Gallons per square foot (Omni).
 * US gal/ft³ constant = 7.48051948051948
 * volume = area × height × 7.48051948
 * galPerFt2 = volume / area (= height × 7.48051948 when height known)
 * Source: https://www.omnicalculator.com (gallons per square foot)
 */

import type { GallonsPerSquareFootResult } from './types';

export const US_GAL_PER_FT3 = 7.48051948051948;

export const SOURCE_NOTE =
  'US gal/ft²: volume=area×height×7.48051948; gal/ft²=volume/area.';

export const DISCLAIMER =
  'Educational US-gallon coverage estimate. Not Imperial gallons.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateGallonsPerSquareFoot(input: {
  areaFt2?: number;
  heightFt?: number;
  volumeGal?: number;
  galPerFt2?: number;
}): GallonsPerSquareFootResult {
  let areaFt2 = input.areaFt2;
  let heightFt = input.heightFt;
  let volumeGal = input.volumeGal;
  let galPerFt2 = input.galPerFt2;

  if (areaFt2 !== undefined && heightFt !== undefined && volumeGal === undefined) {
    if (!(areaFt2 > 0) || !(heightFt > 0)) {
      throw new Error('Area and height must be positive.');
    }
    volumeGal = areaFt2 * heightFt * US_GAL_PER_FT3;
    galPerFt2 = volumeGal / areaFt2;
  } else if (
    areaFt2 !== undefined &&
    volumeGal !== undefined &&
    galPerFt2 === undefined
  ) {
    if (!(areaFt2 > 0) || !(volumeGal > 0)) {
      throw new Error('Area and volume must be positive.');
    }
    galPerFt2 = volumeGal / areaFt2;
    if (heightFt === undefined) heightFt = galPerFt2 / US_GAL_PER_FT3;
  } else if (
    volumeGal !== undefined &&
    galPerFt2 !== undefined &&
    areaFt2 === undefined
  ) {
    if (!(volumeGal > 0) || !(galPerFt2 > 0)) {
      throw new Error('Volume and gal/ft² must be positive.');
    }
    areaFt2 = volumeGal / galPerFt2;
    if (heightFt === undefined) heightFt = galPerFt2 / US_GAL_PER_FT3;
  } else if (
    areaFt2 !== undefined &&
    galPerFt2 !== undefined &&
    volumeGal === undefined
  ) {
    if (!(areaFt2 > 0) || !(galPerFt2 > 0)) {
      throw new Error('Area and gal/ft² must be positive.');
    }
    volumeGal = areaFt2 * galPerFt2;
    if (heightFt === undefined) heightFt = galPerFt2 / US_GAL_PER_FT3;
  } else if (
    heightFt !== undefined &&
    galPerFt2 === undefined &&
    areaFt2 !== undefined &&
    volumeGal !== undefined
  ) {
    // fall through inconsistency check below after computing expected
    galPerFt2 = volumeGal! / areaFt2!;
  } else if (
    areaFt2 !== undefined &&
    heightFt !== undefined &&
    volumeGal !== undefined
  ) {
    const expected = areaFt2 * heightFt * US_GAL_PER_FT3;
    if (Math.abs(expected - volumeGal) > Math.max(1e-6, Math.abs(expected) * 1e-6)) {
      throw new Error('Entered values are inconsistent with V=A×h×7.48051948.');
    }
    galPerFt2 = volumeGal / areaFt2;
  } else {
    throw new Error('Enter a solvable combination of area, height, volume, or gal/ft².');
  }

  if (areaFt2 === undefined || volumeGal === undefined || galPerFt2 === undefined) {
    throw new Error('Could not resolve gallons per square foot.');
  }

  return {
    areaFt2: round(areaFt2, 6),
    heightFt: heightFt === undefined ? null : round(heightFt, 6),
    volumeGal: round(volumeGal, 6),
    galPerFt2: round(galPerFt2, 6),
    interpretation: `${round(galPerFt2, 4)} US gal/ft² · ${round(volumeGal, 4)} US gal over ${round(areaFt2, 4)} ft².`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

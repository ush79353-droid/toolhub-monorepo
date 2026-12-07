/**
 * Simple square-yards (Omni construction/square-yards).
 * Convert L×W to metres → m² → yd² via ÷ 0.83612736; price = yardage × PKR/yd².
 * Source: https://www.omnicalculator.com/construction/square-yards
 */

import { LENGTH_UNITS, type LengthUnit, type SquareYardsResult } from './types';

export const M2_PER_YD2 = 0.83612736;

export const SOURCE_NOTE =
  'Omni square yards: convert dimensions to metres, area = L×W, yd² = m² / 0.83612736.';

export const DISCLAIMER =
  'Educational rectangle yardage estimate. Not a multi-shape area tool.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function toMeters(value: number, unit: LengthUnit): number {
  const found = LENGTH_UNITS.find((u) => u.value === unit);
  if (!found) throw new Error(`Unsupported length unit: ${unit}`);
  return value * found.toMeters;
}

export function calculateSquareYards(input: {
  length: number;
  lengthUnit: LengthUnit;
  width: number;
  widthUnit: LengthUnit;
  pricePerYd2: number;
}): SquareYardsResult {
  const { length, lengthUnit, width, widthUnit, pricePerYd2 } = input;
  if (!(length > 0) || !(width > 0)) {
    throw new Error('Length and width must be positive.');
  }
  if (pricePerYd2 < 0) throw new Error('Price must be non-negative.');

  const lengthM = toMeters(length, lengthUnit);
  const widthM = toMeters(width, widthUnit);
  const areaM2 = lengthM * widthM;
  const yardageYd2 = areaM2 / M2_PER_YD2;
  const estimatedPricePkr = yardageYd2 * pricePerYd2;

  return {
    areaM2: round(areaM2, 6),
    yardageYd2: round(yardageYd2, 6),
    estimatedPricePkr: round(estimatedPricePkr, 2),
    interpretation: `${round(yardageYd2, 3)} yd² · ${round(estimatedPricePkr, 2)} PKR.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

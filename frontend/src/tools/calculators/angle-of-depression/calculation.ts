/**
 * Angle of depression (Omni).
 * θ = arctan(vertical / horizontal)
 * vertical = horizontal · tan(θ)
 * horizontal = vertical / tan(θ)
 * Source: https://www.omnicalculator.com/math/angle-of-depression
 */

import type { AngleOfDepressionResult } from './types';

export const SOURCE_NOTE =
  'Omni angle of depression: θ=arctan(V/H); V=H·tan(θ); H=V/tan(θ).';

export const DISCLAIMER =
  'Educational right-triangle geometry. Not a surveying instrument.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateAngleOfDepression(input: {
  verticalM?: number;
  horizontalM?: number;
  angleDeg?: number;
}): AngleOfDepressionResult {
  const hasV = input.verticalM !== undefined;
  const hasH = input.horizontalM !== undefined;
  const hasA = input.angleDeg !== undefined;
  const count = Number(hasV) + Number(hasH) + Number(hasA);
  if (count !== 2) {
    throw new Error('Enter exactly two values; leave one blank to solve.');
  }

  if (hasV && !(input.verticalM! > 0)) {
    throw new Error('Vertical distance must be positive.');
  }
  if (hasH && !(input.horizontalM! > 0)) {
    throw new Error('Horizontal distance must be positive.');
  }
  if (hasA) {
    const a = input.angleDeg!;
    if (!(a > 0) || !(a < 90)) {
      throw new Error('Angle of depression must be between 0° and 90°.');
    }
  }

  let verticalM: number;
  let horizontalM: number;
  let angleDeg: number;
  let solvedField: AngleOfDepressionResult['solvedField'];

  if (hasV && hasH) {
    verticalM = input.verticalM!;
    horizontalM = input.horizontalM!;
    angleDeg = (Math.atan(verticalM / horizontalM) * 180) / Math.PI;
    solvedField = 'angleDeg';
  } else if (hasH && hasA) {
    horizontalM = input.horizontalM!;
    angleDeg = input.angleDeg!;
    const rad = (angleDeg * Math.PI) / 180;
    // tan → ∞ as angle → 90°; guard extreme values
    if (angleDeg >= 89.999) {
      throw new Error('Angle too close to 90° to resolve a finite vertical.');
    }
    verticalM = horizontalM * Math.tan(rad);
    solvedField = 'verticalM';
  } else {
    verticalM = input.verticalM!;
    angleDeg = input.angleDeg!;
    const rad = (angleDeg * Math.PI) / 180;
    if (angleDeg <= 1e-9) {
      throw new Error('Angle too small to resolve a finite horizontal.');
    }
    horizontalM = verticalM / Math.tan(rad);
    solvedField = 'horizontalM';
  }

  return {
    verticalM: round(verticalM, 6),
    horizontalM: round(horizontalM, 6),
    angleDeg: round(angleDeg, 6),
    solvedField,
    interpretation: `θ ≈ ${round(angleDeg, 3)}° for V=${round(verticalM, 3)} m and H=${round(horizontalM, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/**
 * Circular-segment arch calculator.
 *
 * Given chord length (base) b and rise (sagitta) h of a circular arch:
 *   R = b²/(8h) + h/2
 *   θ = 2 asin(b/(2R))   (radians)
 *   arc length S = R × θ
 *
 * Geometry requires b > 0, h > 0, and b/(2R) ≤ 1 (always true for this R).
 * Reject h that would imply a non-positive radius.
 *
 * Source: circular-segment / Omni construction arch worksheet lineage
 *   https://www.omnicalculator.com/construction/arch
 */

import type { ArchResult, LengthUnit } from './types';

export const SOURCE_NOTE =
  'Circular segment: R = b²/(8h) + h/2, θ = 2 asin(b/(2R)), arc length S = Rθ. Inputs are chord (base) and rise.';

export const DISCLAIMER =
  'Educational geometry worksheet for a circular arch segment. Structural capacity, loading, and elliptical arches are out of scope.';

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
    default:
      throw new Error('Invalid length unit');
  }
}

export function metersToLength(meters: number, unit: LengthUnit): number {
  switch (unit) {
    case 'm':
      return meters;
    case 'cm':
      return meters * 100;
    case 'mm':
      return meters * 1000;
    case 'ft':
      return meters / 0.3048;
    case 'in':
      return meters / 0.0254;
    default:
      throw new Error('Invalid length unit');
  }
}

export function circularArchRadius(base: number, rise: number): number {
  if (!(base > 0) || !(rise > 0)) {
    throw new Error('Base and rise must be positive');
  }
  return (base * base) / (8 * rise) + rise / 2;
}

export function circularArchAngleRad(base: number, radius: number): number {
  const arg = base / (2 * radius);
  if (arg < 0 || arg > 1 + 1e-12) {
    throw new Error('Impossible arch geometry');
  }
  const clamped = Math.min(1, Math.max(0, arg));
  return 2 * Math.asin(clamped);
}

export function circularArchLength(radius: number, angleRad: number): number {
  return radius * angleRad;
}

export function formatLength(value: number, unit: LengthUnit): string {
  const rounded = Math.round(value * 1000) / 1000;
  return `${rounded.toLocaleString('en-US', {
    maximumFractionDigits: 3,
  })} ${unit}`;
}

export function calculateArch(
  base: number,
  rise: number,
  lengthUnit: LengthUnit,
): ArchResult {
  const baseM = lengthToMeters(base, lengthUnit);
  const riseM = lengthToMeters(rise, lengthUnit);
  const radiusM = circularArchRadius(baseM, riseM);
  const angleRad = circularArchAngleRad(baseM, radiusM);
  const arcM = circularArchLength(radiusM, angleRad);

  const radius = metersToLength(radiusM, lengthUnit);
  const arcLength = metersToLength(arcM, lengthUnit);
  const centralAngleDeg = (angleRad * 180) / Math.PI;

  return {
    radius,
    centralAngleRad: angleRad,
    centralAngleDeg,
    arcLength,
    formattedRadius: formatLength(radius, lengthUnit),
    formattedArcLength: formatLength(arcLength, lengthUnit),
    interpretation: `Circular arch: radius ${formatLength(radius, lengthUnit)}, central angle ${centralAngleDeg.toFixed(2)}°, arc length ${formatLength(arcLength, lengthUnit)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

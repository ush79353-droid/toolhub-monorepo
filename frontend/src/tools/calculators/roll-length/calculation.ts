/**
 * Pure roll-length engine — SI meters internally; no React / Mongo / HTTP.
 */

import type {
  DensityUnit,
  DiameterUnit,
  LengthUnit,
  RollLengthResult,
  SolveTarget,
  ThicknessUnit,
  WidthUnit,
} from './types';

export const M_PER_MM = 0.001;
export const M_PER_CM = 0.01;
export const M_PER_KM = 1000;
export const M_PER_IN = 0.0254;
export const M_PER_FT = 0.3048;
export const M_PER_YD = 0.9144;
export const M_PER_UM = 1e-6;
export const M_PER_MIL = 0.0000254;

export function roundN(n: number, digits = 9): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function diameterToMeters(value: number, unit: DiameterUnit): number {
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

export function metersToDiameter(meters: number, unit: DiameterUnit): number {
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

export function thicknessToMeters(
  value: number,
  unit: ThicknessUnit
): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'um':
      return value * M_PER_UM;
    case 'mm':
      return value * M_PER_MM;
    case 'cm':
      return value * M_PER_CM;
    case 'in':
      return value * M_PER_IN;
    case 'mil':
      return value * M_PER_MIL;
    default:
      return NaN;
  }
}

export function metersToThickness(
  meters: number,
  unit: ThicknessUnit
): number {
  if (!Number.isFinite(meters)) return NaN;
  switch (unit) {
    case 'um':
      return meters / M_PER_UM;
    case 'mm':
      return meters / M_PER_MM;
    case 'cm':
      return meters / M_PER_CM;
    case 'in':
      return meters / M_PER_IN;
    case 'mil':
      return meters / M_PER_MIL;
    default:
      return NaN;
  }
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * M_PER_MM;
    case 'cm':
      return value * M_PER_CM;
    case 'm':
      return value;
    case 'km':
      return value * M_PER_KM;
    case 'in':
      return value * M_PER_IN;
    case 'ft':
      return value * M_PER_FT;
    case 'yd':
      return value * M_PER_YD;
    default:
      return NaN;
  }
}

export function metersToLength(meters: number, unit: LengthUnit): number {
  if (!Number.isFinite(meters)) return NaN;
  switch (unit) {
    case 'mm':
      return meters / M_PER_MM;
    case 'cm':
      return meters / M_PER_CM;
    case 'm':
      return meters;
    case 'km':
      return meters / M_PER_KM;
    case 'in':
      return meters / M_PER_IN;
    case 'ft':
      return meters / M_PER_FT;
    case 'yd':
      return meters / M_PER_YD;
    default:
      return NaN;
  }
}

export function widthToMeters(value: number, unit: WidthUnit): number {
  return diameterToMeters(value, unit);
}

export function densityToKgPerM3(value: number, unit: DensityUnit): number {
  if (!Number.isFinite(value) || value < 0) return NaN;
  return unit === 'g_cm3' ? value * 1000 : value;
}

/** L = π(D² − d²) / (4T)  — all meters */
export function calculateLengthMeters(
  outerM: number,
  innerM: number,
  thicknessM: number
): number {
  if (
    !Number.isFinite(outerM) ||
    !Number.isFinite(innerM) ||
    !Number.isFinite(thicknessM) ||
    outerM < 0 ||
    innerM < 0 ||
    thicknessM <= 0 ||
    innerM > outerM
  ) {
    return NaN;
  }
  return (Math.PI * (outerM ** 2 - innerM ** 2)) / (4 * thicknessM);
}

/** D = √(d² + 4LT/π) */
export function calculateOuterMeters(
  innerM: number,
  thicknessM: number,
  lengthM: number
): number {
  if (
    !Number.isFinite(innerM) ||
    !Number.isFinite(thicknessM) ||
    !Number.isFinite(lengthM) ||
    innerM < 0 ||
    thicknessM <= 0 ||
    lengthM < 0
  ) {
    return NaN;
  }
  const under = innerM ** 2 + (4 * lengthM * thicknessM) / Math.PI;
  if (under < 0) return NaN;
  return Math.sqrt(under);
}

/** d = √(D² − 4LT/π) */
export function calculateInnerMeters(
  outerM: number,
  thicknessM: number,
  lengthM: number
): number {
  if (
    !Number.isFinite(outerM) ||
    !Number.isFinite(thicknessM) ||
    !Number.isFinite(lengthM) ||
    outerM < 0 ||
    thicknessM <= 0 ||
    lengthM < 0
  ) {
    return NaN;
  }
  const under = outerM ** 2 - (4 * lengthM * thicknessM) / Math.PI;
  if (under < 0) return NaN;
  return Math.sqrt(under);
}

/** T = π(D² − d²) / (4L) */
export function calculateThicknessMeters(
  outerM: number,
  innerM: number,
  lengthM: number
): number {
  if (
    !Number.isFinite(outerM) ||
    !Number.isFinite(innerM) ||
    !Number.isFinite(lengthM) ||
    outerM < 0 ||
    innerM < 0 ||
    lengthM <= 0 ||
    innerM > outerM
  ) {
    return NaN;
  }
  return (Math.PI * (outerM ** 2 - innerM ** 2)) / (4 * lengthM);
}

export function approximateTurns(
  outerM: number,
  innerM: number,
  thicknessM: number
): number {
  if (
    !Number.isFinite(outerM) ||
    !Number.isFinite(innerM) ||
    !Number.isFinite(thicknessM) ||
    thicknessM <= 0 ||
    innerM > outerM
  ) {
    return NaN;
  }
  return (outerM - innerM) / (2 * thicknessM);
}

export function crossSectionAreaM2(outerM: number, innerM: number): number {
  if (
    !Number.isFinite(outerM) ||
    !Number.isFinite(innerM) ||
    innerM > outerM
  ) {
    return NaN;
  }
  return (Math.PI / 4) * (outerM ** 2 - innerM ** 2);
}

export function calculateRoll(input: {
  solveTarget: SolveTarget;
  outerM: number;
  innerM: number;
  thicknessM: number;
  lengthM: number;
  outerUnit: DiameterUnit;
  innerUnit: DiameterUnit;
  thicknessUnit: ThicknessUnit;
  lengthUnit: LengthUnit;
  widthM: number | null;
  densityKgM3: number | null;
}): RollLengthResult {
  const warnings = [
    'Assumes uniform thickness, tight winding, negligible gaps/compression, and circular geometry.',
    'Real rolls may differ due to tension, fluff, and measurement error.',
  ];
  const formulaSteps: string[] = [];

  let outerM = input.outerM;
  let innerM = input.innerM;
  let thicknessM = input.thicknessM;
  let lengthM = input.lengthM;
  let formulaUsed = '';

  switch (input.solveTarget) {
    case 'length': {
      formulaUsed = 'L = π(D² − d²) / (4T)';
      lengthM = calculateLengthMeters(outerM, innerM, thicknessM);
      formulaSteps.push(
        `D = ${outerM} m, d = ${innerM} m, T = ${thicknessM} m`
      );
      formulaSteps.push(formulaUsed);
      formulaSteps.push(
        `L = π(${outerM}² − ${innerM}²) / (4 × ${thicknessM})`
      );
      formulaSteps.push(`L ≈ ${roundN(lengthM, 6)} m`);
      break;
    }
    case 'outer': {
      formulaUsed = 'D = √(d² + 4LT/π)';
      outerM = calculateOuterMeters(innerM, thicknessM, lengthM);
      formulaSteps.push(
        `d = ${innerM} m, T = ${thicknessM} m, L = ${lengthM} m`
      );
      formulaSteps.push(formulaUsed);
      formulaSteps.push(`D ≈ ${roundN(outerM, 6)} m`);
      break;
    }
    case 'inner': {
      formulaUsed = 'd = √(D² − 4LT/π)';
      const under =
        outerM ** 2 - (4 * lengthM * thicknessM) / Math.PI;
      if (under < 0) {
        return {
          solveTarget: input.solveTarget,
          breakdown: {
            outerM,
            innerM: NaN,
            thicknessM,
            lengthM,
            outerDisplay: metersToDiameter(outerM, input.outerUnit),
            innerDisplay: NaN,
            thicknessDisplay: metersToThickness(
              thicknessM,
              input.thicknessUnit
            ),
            lengthDisplay: metersToLength(lengthM, input.lengthUnit),
            outerRadiusM: outerM / 2,
            innerRadiusM: NaN,
            radialDepthM: NaN,
            approxTurns: NaN,
            crossSectionAreaM2: NaN,
            volumeM3: null,
            massKg: null,
            formulaUsed,
          },
          explanation:
            'Cannot compute inner diameter: 4LT/π exceeds D² (inconsistent inputs).',
          formulaSteps: [formulaUsed, 'Argument under the square root is negative.'],
          warnings,
        };
      }
      innerM = calculateInnerMeters(outerM, thicknessM, lengthM);
      formulaSteps.push(
        `D = ${outerM} m, T = ${thicknessM} m, L = ${lengthM} m`
      );
      formulaSteps.push(formulaUsed);
      formulaSteps.push(`d ≈ ${roundN(innerM, 6)} m`);
      break;
    }
    case 'thickness': {
      formulaUsed = 'T = π(D² − d²) / (4L)';
      thicknessM = calculateThicknessMeters(outerM, innerM, lengthM);
      formulaSteps.push(
        `D = ${outerM} m, d = ${innerM} m, L = ${lengthM} m`
      );
      formulaSteps.push(formulaUsed);
      formulaSteps.push(`T ≈ ${roundN(thicknessM, 9)} m`);
      break;
    }
    default:
      break;
  }

  const area = crossSectionAreaM2(outerM, innerM);
  const turns = approximateTurns(outerM, innerM, thicknessM);
  const radialDepth = (outerM - innerM) / 2;
  let volumeM3: number | null = null;
  let massKg: number | null = null;
  if (
    input.widthM != null &&
    Number.isFinite(input.widthM) &&
    input.widthM > 0 &&
    Number.isFinite(area)
  ) {
    volumeM3 = area * input.widthM;
  }
  if (
    input.widthM != null &&
    input.densityKgM3 != null &&
    Number.isFinite(input.widthM) &&
    Number.isFinite(input.densityKgM3) &&
    input.widthM > 0 &&
    input.densityKgM3 >= 0 &&
    Number.isFinite(lengthM) &&
    Number.isFinite(thicknessM)
  ) {
    massKg = lengthM * thicknessM * input.widthM * input.densityKgM3;
  }

  const outerDisplay = metersToDiameter(outerM, input.outerUnit);
  const innerDisplay = metersToDiameter(innerM, input.innerUnit);
  const thicknessDisplay = metersToThickness(
    thicknessM,
    input.thicknessUnit
  );
  const lengthDisplay = metersToLength(lengthM, input.lengthUnit);

  return {
    solveTarget: input.solveTarget,
    breakdown: {
      outerM,
      innerM,
      thicknessM,
      lengthM,
      outerDisplay,
      innerDisplay,
      thicknessDisplay,
      lengthDisplay,
      outerRadiusM: outerM / 2,
      innerRadiusM: innerM / 2,
      radialDepthM: radialDepth,
      approxTurns: turns,
      crossSectionAreaM2: area,
      volumeM3,
      massKg,
      formulaUsed,
    },
    explanation: `${formulaUsed} → L ≈ ${roundN(lengthDisplay, 6)} ${input.lengthUnit}, D ≈ ${roundN(outerDisplay, 6)} ${input.outerUnit}, d ≈ ${roundN(innerDisplay, 6)} ${input.innerUnit}, T ≈ ${roundN(thicknessDisplay, 6)} ${input.thicknessUnit}.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: RollLengthResult,
  units: {
    outer: string;
    inner: string;
    thickness: string;
    length: string;
  },
  pageUrl: string
): string {
  const b = result.breakdown;
  return [
    'Roll Length Calculator | Omega Calculators',
    '',
    result.explanation,
    `Outer diameter (D): ${roundN(b.outerDisplay, 6)} ${units.outer}`,
    `Inner diameter (d): ${roundN(b.innerDisplay, 6)} ${units.inner}`,
    `Thickness (T): ${roundN(b.thicknessDisplay, 6)} ${units.thickness}`,
    `Length (L): ${roundN(b.lengthDisplay, 6)} ${units.length}`,
    `Formula: ${b.formulaUsed}`,
    `Approx. turns: ${roundN(b.approxTurns, 2)}`,
    '',
    'Assumes tight, uniform winding.',
    '',
    pageUrl,
  ].join('\n');
}

/**
 * Roll Length — input validation (pure).
 */

import {
  calculateRoll,
  densityToKgPerM3,
  diameterToMeters,
  lengthToMeters,
  thicknessToMeters,
  widthToMeters,
} from './calculation';
import type {
  RollLengthFieldErrors,
  RollLengthInput,
  RollLengthResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function requirePositive(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

function requireNonNeg(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

export function validateRollLengthInputs(input: RollLengthInput): {
  ok: boolean;
  errors: RollLengthFieldErrors;
} {
  const errors: RollLengthFieldErrors = {};
  const target = input.solveTarget;

  if (target !== 'outer') {
    const e = requirePositive(input.outerDiameter, 'Outer diameter');
    if (e) errors.outerDiameter = e;
  } else {
    // outer is solved — leave blank ok, but if filled ignore
  }

  if (target !== 'inner') {
    const e = requireNonNeg(input.innerDiameter, 'Inner diameter');
    if (e) errors.innerDiameter = e;
  }

  if (target !== 'thickness') {
    const e = requirePositive(input.thickness, 'Material thickness');
    if (e) errors.thickness = e;
  }

  if (target !== 'length') {
    const e = requireNonNeg(input.length, 'Material length');
    if (e) errors.length = e;
    if (!e) {
      const L = parseNumber(input.length);
      if (target === 'thickness' && L === 0) {
        errors.length = 'Material length must be greater than zero.';
      }
    }
  }

  // Cross-field: D >= d when both known
  if (target === 'length' || target === 'thickness') {
    const D = parseNumber(input.outerDiameter);
    const d = parseNumber(input.innerDiameter);
    if (
      D !== null &&
      d !== null &&
      !errors.outerDiameter &&
      !errors.innerDiameter
    ) {
      const Dm = diameterToMeters(D, input.outerUnit);
      const dm = diameterToMeters(d, input.innerUnit);
      if (dm > Dm) {
        errors.innerDiameter =
          'Inner diameter cannot exceed outer diameter.';
      }
    }
  }

  if (input.showOptional) {
    if (trim(input.width) !== '') {
      const w = parseNumber(input.width);
      if (w === null || w < 0) {
        errors.width = 'Width must be a non-negative number.';
      }
    }
    if (trim(input.density) !== '') {
      const dens = parseNumber(input.density);
      if (dens === null || dens < 0) {
        errors.density = 'Density must be a non-negative number.';
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateRollLength(input: RollLengthInput): {
  errors: RollLengthFieldErrors;
  result: RollLengthResult | null;
} {
  const { ok, errors } = validateRollLengthInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fallback = 0) => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };

  const target = input.solveTarget;
  const outerM =
    target === 'outer'
      ? 0
      : diameterToMeters(num(input.outerDiameter), input.outerUnit);
  const innerM =
    target === 'inner'
      ? 0
      : diameterToMeters(num(input.innerDiameter), input.innerUnit);
  const thicknessM =
    target === 'thickness'
      ? 0.001
      : thicknessToMeters(num(input.thickness), input.thicknessUnit);
  const lengthM =
    target === 'length'
      ? 0
      : lengthToMeters(num(input.length), input.lengthUnit);

  // For outer solve, need inner/T/L; for inner need outer/T/L
  let widthM: number | null = null;
  let densityKgM3: number | null = null;
  if (input.showOptional && trim(input.width) !== '') {
    widthM = widthToMeters(num(input.width), input.widthUnit);
  }
  if (input.showOptional && trim(input.density) !== '') {
    densityKgM3 = densityToKgPerM3(num(input.density), input.densityUnit);
  }

  // Re-validate consistency for inner solve after SI conversion
  if (target === 'inner') {
    const under =
      outerM ** 2 - (4 * lengthM * thicknessM) / Math.PI;
    if (under < 0) {
      return {
        errors: {
          form: 'Inputs are inconsistent: 4LT/π exceeds D² (cannot solve for inner diameter).',
        },
        result: null,
      };
    }
  }

  if (target === 'outer' || target === 'inner') {
    if (thicknessM <= 0) {
      return {
        errors: { thickness: 'Material thickness must be greater than zero.' },
        result: null,
      };
    }
  }

  const result = calculateRoll({
    solveTarget: target,
    outerM: target === 'outer' ? 0 : outerM,
    innerM: target === 'inner' ? 0 : innerM,
    thicknessM: target === 'thickness' ? 0.001 : thicknessM,
    lengthM: target === 'length' ? 0 : lengthM,
    outerUnit: input.outerUnit,
    innerUnit: input.innerUnit,
    thicknessUnit: input.thicknessUnit,
    lengthUnit: input.lengthUnit,
    widthM,
    densityKgM3,
  });

  // Fix placeholders: calculateRoll for outer/inner/thickness overwrites correctly;
  // for thickness mode we passed dummy thickness — calculateRoll replaces it.
  // For outer we passed outerM=0 — calculateRoll replaces it.
  // For length we passed lengthM=0 — calculateRoll replaces it.

  if (
    !Number.isFinite(result.breakdown.lengthM) ||
    !Number.isFinite(result.breakdown.outerM) ||
    !Number.isFinite(result.breakdown.innerM) ||
    !Number.isFinite(result.breakdown.thicknessM)
  ) {
    return {
      errors: {
        form: 'Could not compute a finite result from the given inputs.',
      },
      result: null,
    };
  }

  if (result.breakdown.innerM > result.breakdown.outerM + 1e-15) {
    return {
      errors: {
        innerDiameter: 'Inner diameter cannot exceed outer diameter.',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}

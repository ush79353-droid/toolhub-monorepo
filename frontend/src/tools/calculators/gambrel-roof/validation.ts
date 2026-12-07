import {
  calculateGambrelHalfCircle,
  calculateGambrelHalfCircleFromLower,
  calculateGambrelTwoPitch,
} from './calculation';
import type {
  GambrelRoofFieldErrors,
  GambrelRoofInput,
  GambrelRoofResult,
} from './types';

export interface GambrelRoofValidation {
  isValid: boolean;
  errors: GambrelRoofFieldErrors;
  result: GambrelRoofResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateGambrelRoofInput(
  input: GambrelRoofInput,
): GambrelRoofValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const e = parseNum(input.eavesM);
  const g = parseNum(input.gableM);
  const phi = parseNum(input.upperAngleDeg);
  const theta = parseNum(input.lowerAngleDeg);
  const x1 = parseNum(input.lowerRunM);

  if (L.blank || W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GambrelRoofFieldErrors = {};

  const requirePos = (
    key: keyof GambrelRoofInput,
    p: ReturnType<typeof parseNum>,
    label: string,
  ): number | undefined => {
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return undefined;
    }
    return p.value;
  };

  const requireNonNeg = (
    key: keyof GambrelRoofInput,
    p: ReturnType<typeof parseNum>,
    label: string,
  ): number | undefined => {
    if (p.blank) {
      errors[key] = `Enter ${label} (0 allowed).`;
      return undefined;
    }
    if (p.invalid || p.value === null || p.value < 0) {
      errors[key] = `Enter a non-negative ${label}.`;
      return undefined;
    }
    return p.value;
  };

  const lengthM = requirePos('lengthM', L, 'building length');
  const widthM = requirePos('widthM', W, 'building width');
  const eavesM = requireNonNeg('eavesM', e, 'eaves overhang');
  const gableM = requireNonNeg('gableM', g, 'gable overhang');

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    if (input.method === 'half-circle') {
      if (!phi.blank && !theta.blank && phi.value !== null && theta.value !== null) {
        const expected = phi.value + 45;
        if (Math.abs(theta.value - expected) > 0.05) {
          errors.lowerAngleDeg = 'Half-circle requires θ = Φ + 45°.';
          return { isValid: false, errors, result: null };
        }
      }
      if (!phi.blank) {
        if (phi.invalid || phi.value === null) {
          errors.upperAngleDeg = 'Enter a valid upper angle.';
          return { isValid: false, errors, result: null };
        }
        const result = calculateGambrelHalfCircle({
          lengthM: lengthM!,
          widthM: widthM!,
          eavesM: eavesM!,
          gableM: gableM!,
          upperAngleDeg: phi.value,
        });
        return { isValid: true, errors: {}, result };
      }
      if (!theta.blank) {
        if (theta.invalid || theta.value === null) {
          errors.lowerAngleDeg = 'Enter a valid lower angle.';
          return { isValid: false, errors, result: null };
        }
        const result = calculateGambrelHalfCircleFromLower({
          lengthM: lengthM!,
          widthM: widthM!,
          eavesM: eavesM!,
          gableM: gableM!,
          lowerAngleDeg: theta.value,
        });
        return { isValid: true, errors: {}, result };
      }
      return { isValid: false, errors: {}, result: null };
    }

    // two-pitch
    if (phi.blank || theta.blank || x1.blank) {
      return { isValid: false, errors: {}, result: null };
    }
    if (phi.invalid || phi.value === null || !(phi.value > 0 && phi.value < 90)) {
      errors.upperAngleDeg = 'Enter upper angle in (0°, 90°).';
    }
    if (
      theta.invalid ||
      theta.value === null ||
      !(theta.value > 0 && theta.value < 90)
    ) {
      errors.lowerAngleDeg = 'Enter lower angle in (0°, 90°).';
    }
    if (x1.invalid || x1.value === null || !(x1.value > 0)) {
      errors.lowerRunM = 'Enter a positive lower run.';
    }
    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null };
    }
    const result = calculateGambrelTwoPitch({
      lengthM: lengthM!,
      widthM: widthM!,
      eavesM: eavesM!,
      gableM: gableM!,
      upperAngleDeg: phi.value!,
      lowerAngleDeg: theta.value!,
      lowerRunM: x1.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error ? err.message : 'Could not calculate gambrel roof.',
      },
      result: null,
    };
  }
}

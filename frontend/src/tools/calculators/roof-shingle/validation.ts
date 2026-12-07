import {
  calculateRoofShingle,
  DEFAULT_BUNDLE_COVERAGE_M2,
  DEFAULT_BUNDLE_SIZE,
  DEFAULT_PITCH_X12,
  pitchX12FromDegrees,
  pitchX12FromPercent,
} from './calculation';
import type {
  RoofShingleFieldErrors,
  RoofShingleInput,
  RoofShingleResult,
} from './types';

export interface RoofShingleValidation {
  isValid: boolean;
  errors: RoofShingleFieldErrors;
  result: RoofShingleResult | null;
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

export function validateRoofShingleInput(
  input: RoofShingleInput,
): RoofShingleValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const x12 = parseNum(input.pitchX12);
  const alt = parseNum(input.pitchAltValue);
  const cov = parseNum(input.bundleCoverageM2);
  const size = parseNum(input.bundleSize);

  if (L.blank || W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RoofShingleFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive roof length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive roof width.';
  }

  let pitchX12 = DEFAULT_PITCH_X12;
  if (input.pitchEntry === 'x12') {
    if (x12.blank) pitchX12 = DEFAULT_PITCH_X12;
    else if (x12.invalid || x12.value === null || x12.value < 0) {
      errors.pitchX12 = 'Enter a non-negative x:12 pitch.';
    } else pitchX12 = x12.value;
  } else if (alt.blank) {
    errors.pitchAltValue = 'Enter pitch percent or degrees.';
  } else if (alt.invalid || alt.value === null || !(alt.value > 0)) {
    errors.pitchAltValue = 'Enter a positive pitch value.';
  } else {
    try {
      pitchX12 =
        input.pitchAltUnit === 'percent'
          ? pitchX12FromPercent(alt.value)
          : pitchX12FromDegrees(alt.value);
    } catch (err) {
      errors.pitchAltValue =
        err instanceof Error ? err.message : 'Invalid pitch.';
    }
  }

  let bundleCoverageM2 = DEFAULT_BUNDLE_COVERAGE_M2;
  if (!cov.blank) {
    if (cov.invalid || cov.value === null || !(cov.value > 0)) {
      errors.bundleCoverageM2 = 'Enter positive coverage.';
    } else bundleCoverageM2 = cov.value;
  }

  let bundleSize = DEFAULT_BUNDLE_SIZE;
  if (!size.blank) {
    if (
      size.invalid ||
      size.value === null ||
      !(size.value > 0) ||
      !Number.isInteger(size.value)
    ) {
      errors.bundleSize = 'Enter a positive whole number.';
    } else bundleSize = size.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRoofShingle({
      lengthM: L.value!,
      widthM: W.value!,
      pitchX12,
      bundleCoverageM2,
      bundleSize,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

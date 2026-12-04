import { calculateWellVolume, convertLengthToMeters } from './calculation';
import type {
  WellVolumeFieldErrors,
  WellVolumeInput,
  WellVolumeResult,
} from './types';

function parsePositive(
  raw: string,
  field: keyof WellVolumeFieldErrors,
  errors: WellVolumeFieldErrors,
  opts?: { allowZero?: boolean }
): number | null {
  const t = raw.trim();
  if (!t) {
    errors[field] = 'Enter a number.';
    return null;
  }
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (n < 0) {
    errors[field] = 'Cannot be negative.';
    return null;
  }
  if (!opts?.allowZero && n <= 0) {
    errors[field] = 'Must be greater than zero.';
    return null;
  }
  return n;
}

export function evaluateWellVolume(
  input: WellVolumeInput
): { errors: WellVolumeFieldErrors; result: WellVolumeResult | null } {
  const errors: WellVolumeFieldErrors = {};

  const diameter = parsePositive(input.diameter, 'diameter', errors);
  const totalDepth = parsePositive(input.totalDepth, 'totalDepth', errors);
  const staticWaterDepth = parsePositive(
    input.staticWaterDepth,
    'staticWaterDepth',
    errors,
    { allowZero: true }
  );

  if (
    diameter == null ||
    totalDepth == null ||
    staticWaterDepth == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  const totalM = convertLengthToMeters(totalDepth, input.totalDepthUnit);
  const staticM = convertLengthToMeters(
    staticWaterDepth,
    input.staticWaterDepthUnit
  );
  if (staticM > totalM) {
    errors.staticWaterDepth =
      'Static water depth cannot exceed total well depth.';
    return { errors, result: null };
  }

  try {
    const result = calculateWellVolume({
      diameter,
      diameterUnit: input.diameterUnit,
      totalDepth,
      totalDepthUnit: input.totalDepthUnit,
      staticWaterDepth,
      staticWaterDepthUnit: input.staticWaterDepthUnit,
      resultUnit: input.resultUnit,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}

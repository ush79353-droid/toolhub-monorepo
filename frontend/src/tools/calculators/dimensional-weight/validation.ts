import { generateDimensionalWeightResult } from './calculation';
import type {
  DimensionalWeightInput,
  DimensionalWeightResult,
  DwFieldErrors,
  LengthUnit,
  UnitSystem,
  WeightUnit,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: DwFieldErrors,
  key: keyof DwFieldErrors,
  opts?: { allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts?.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateDimensionalWeight(input: DimensionalWeightInput): {
  errors: DwFieldErrors;
  result: DimensionalWeightResult | null;
} {
  const errors: DwFieldErrors = {};

  if (input.unitSystem !== 'metric' && input.unitSystem !== 'imperial') {
    errors.form = 'Invalid unit system.';
    return { errors, result: null };
  }

  const length = parsePos(input.length, 'length', errors, 'length');
  const width = parsePos(input.width, 'width', errors, 'width');
  const height = parsePos(input.height, 'height', errors, 'height');
  const actualWeight = parsePos(
    input.actualWeight,
    'actual weight',
    errors,
    'actualWeight',
    { allowZero: true }
  );
  const upsFactor = parsePos(
    input.upsFactor,
    'UPS dimensional factor',
    errors,
    'upsFactor'
  );
  const fedexFactor = parsePos(
    input.fedexFactor,
    'FedEx dimensional factor',
    errors,
    'fedexFactor'
  );
  const uspsFactor = parsePos(
    input.uspsFactor,
    'USPS dimensional factor',
    errors,
    'uspsFactor'
  );

  if (
    length == null ||
    width == null ||
    height == null ||
    actualWeight == null ||
    upsFactor == null ||
    fedexFactor == null ||
    uspsFactor == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateDimensionalWeightResult({
      unitSystem: input.unitSystem as UnitSystem,
      length,
      width,
      height,
      lengthUnit: input.lengthUnit as LengthUnit,
      actualWeight,
      weightUnit: input.weightUnit as WeightUnit,
      upsFactor,
      fedexFactor,
      uspsFactor,
      roundUp: input.roundUp,
    }),
  };
}

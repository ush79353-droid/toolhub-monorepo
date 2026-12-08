import { calculateWeight } from './calculation';
import {
  WEIGHT_UNIT_BY_ID,
  createBlankInput,
  createDefaultInput,
  type WeightFieldErrors,
  type WeightInput,
  type WeightResult,
  type WeightUnitId,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function isSupportedUnit(id: string): id is WeightUnitId {
  return Object.prototype.hasOwnProperty.call(WEIGHT_UNIT_BY_ID, id);
}

export function evaluateWeight(input: WeightInput): {
  errors: WeightFieldErrors;
  result: WeightResult | null;
  incomplete: boolean;
} {
  const errors: WeightFieldErrors = {};

  if (!isFilled(input.value)) {
    return {
      errors: { value: 'Please enter a valid weight value.' },
      result: null,
      incomplete: true,
    };
  }

  const trimmed = input.value.trim();
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(trimmed)) {
    errors.value = 'Please enter a valid weight value.';
  } else {
    const n = Number(trimmed);
    if (!Number.isFinite(n)) {
      errors.value = 'Please enter a valid weight value.';
    } else if (n < 0) {
      errors.value = 'Please enter a valid weight value.';
    }
  }

  if (!isSupportedUnit(input.fromUnit)) {
    errors.fromUnit = 'Please select a source unit.';
  }
  if (!isSupportedUnit(input.toUnit)) {
    errors.toUnit = 'Please select a destination unit.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: false };
  }

  try {
    const result = calculateWeight(input);
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'The selected unit is not supported.';
    return { errors: { form: message }, result: null, incomplete: false };
  }
}

export function resetWeightCalculator(): WeightInput {
  return createDefaultInput();
}

export function clearWeightCalculator(): WeightInput {
  return createBlankInput();
}

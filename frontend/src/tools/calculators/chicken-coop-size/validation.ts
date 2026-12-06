import { calculateChickenCoopSize } from './calculation';
import type {
  ChickenCoopSizeFieldErrors,
  ChickenCoopSizeInput,
  ChickenCoopSizeResult,
} from './types';

export interface ChickenCoopSizeValidation {
  isValid: boolean;
  errors: ChickenCoopSizeFieldErrors;
  result: ChickenCoopSizeResult | null;
}

function parseWhole(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateChickenCoopSizeInput(
  input: ChickenCoopSizeInput,
): ChickenCoopSizeValidation {
  const regular = parseWhole(input.regularCount);
  const bantam = parseWhole(input.bantamCount);

  if (regular.blank && bantam.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ChickenCoopSizeFieldErrors = {};
  if (
    regular.blank ||
    regular.invalid ||
    regular.value === null ||
    regular.value < 0
  ) {
    errors.regularCount = 'Enter a non-negative whole number of regular chickens.';
  }
  if (
    bantam.blank ||
    bantam.invalid ||
    bantam.value === null ||
    bantam.value < 0
  ) {
    errors.bantamCount = 'Enter a non-negative whole number of bantam chickens.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateChickenCoopSize({
      dayLocation: input.dayLocation,
      regularCount: regular.value!,
      bantamCount: bantam.value!,
      areaUnit: input.areaUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate coop size.',
      },
      result: null,
    };
  }
}

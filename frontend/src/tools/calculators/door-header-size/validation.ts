import {
  maxSpanForSize,
  recommendSizeForOpening,
  toInches,
} from './calculation';
import type {
  DoorHeaderFieldErrors,
  DoorHeaderInput,
  DoorHeaderResult,
} from './types';

export interface DoorHeaderValidation {
  isValid: boolean;
  errors: DoorHeaderFieldErrors;
  result: DoorHeaderResult | null;
}

function parsePos(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateDoorHeaderInput(
  input: DoorHeaderInput,
): DoorHeaderValidation {
  if (input.goal === 'max-span') {
    try {
      return {
        isValid: true,
        errors: {},
        result: maxSpanForSize(input.headerSize, input.spanUnit),
      };
    } catch (e) {
      return {
        isValid: false,
        errors: {
          form: e instanceof Error ? e.message : 'Could not calculate span.',
        },
        result: null,
      };
    }
  }

  const opening = parsePos(input.roughOpening);
  if (opening.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (
    opening.invalid ||
    opening.value === null ||
    !(opening.value > 0)
  ) {
    return {
      isValid: false,
      errors: { roughOpening: 'Enter a positive rough opening.' },
      result: null,
    };
  }

  try {
    const inches = toInches(input.roughOpeningUnit, opening.value);
    return {
      isValid: true,
      errors: {},
      result: recommendSizeForOpening(inches, input.spanUnit),
    };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not recommend size.',
      },
      result: null,
    };
  }
}

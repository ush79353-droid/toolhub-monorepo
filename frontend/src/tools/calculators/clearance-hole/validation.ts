import { calculateClearanceHole } from './calculation';
import type {
  ClearanceHoleFieldErrors,
  ClearanceHoleInput,
  ClearanceHoleResult,
} from './types';

export interface ClearanceHoleValidation {
  isValid: boolean;
  errors: ClearanceHoleFieldErrors;
  result: ClearanceHoleResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

function toMm(value: number, unit: ClearanceHoleInput['unit']): number {
  return unit === 'in' ? value * 25.4 : value;
}

export function validateClearanceHoleInput(
  input: ClearanceHoleInput,
): ClearanceHoleValidation {
  const custom = parseNumber(input.customDiameter);
  const head = parseNumber(input.headDiameter);

  if (
    input.screwSize === 'custom' &&
    custom.blank &&
    head.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }
  if (input.screwSize !== 'custom' && head.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ClearanceHoleFieldErrors = {};
  if (input.screwSize === 'custom') {
    if (
      custom.blank ||
      custom.invalid ||
      custom.value === null ||
      custom.value <= 0
    ) {
      errors.customDiameter = 'Enter a positive fastener diameter.';
    }
  }
  if (head.blank || head.invalid || head.value === null || head.value <= 0) {
    errors.headDiameter = 'Enter a positive head diameter.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateClearanceHole({
      screwSize: input.screwSize,
      customDiameterMm:
        input.screwSize === 'custom'
          ? toMm(custom.value!, input.unit)
          : null,
      headDiameterMm: toMm(head.value!, input.unit),
      fitClass: input.fitClass,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate clearance hole.',
      },
      result: null,
    };
  }
}

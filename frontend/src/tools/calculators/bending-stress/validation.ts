import { calculateBendingStress } from './calculation';
import type {
  BendingStressFieldErrors,
  BendingStressInput,
  BendingStressResult,
} from './types';

export interface BendingStressValidation {
  isValid: boolean;
  errors: BendingStressFieldErrors;
  result: BendingStressResult | null;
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

export function validateBendingStressInput(
  input: BendingStressInput,
): BendingStressValidation {
  const side = parseNumber(input.side);
  const width = parseNumber(input.width);
  const height = parseNumber(input.height);
  const diameter = parseNumber(input.diameter);
  const moment = parseNumber(input.moment);

  if (
    side.blank &&
    width.blank &&
    height.blank &&
    diameter.blank &&
    moment.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BendingStressFieldErrors = {};
  if (input.shape === 'square') {
    if (side.blank || side.invalid || side.value === null || side.value <= 0) {
      errors.side = 'Enter a positive side length (mm).';
    }
  } else if (input.shape === 'rectangle') {
    if (width.blank || width.invalid || width.value === null || width.value <= 0) {
      errors.width = 'Enter a positive width (mm).';
    }
    if (
      height.blank ||
      height.invalid ||
      height.value === null ||
      height.value <= 0
    ) {
      errors.height = 'Enter a positive height (mm).';
    }
  } else {
    if (
      diameter.blank ||
      diameter.invalid ||
      diameter.value === null ||
      diameter.value <= 0
    ) {
      errors.diameter = 'Enter a positive diameter (mm).';
    }
  }
  if (
    moment.blank ||
    moment.invalid ||
    moment.value === null ||
    !Number.isFinite(moment.value)
  ) {
    errors.moment = 'Enter the applied bending moment (N·m).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBendingStress({
      shape: input.shape,
      sideM: (side.value ?? 0) / 1000,
      widthM: (width.value ?? 0) / 1000,
      heightM: (height.value ?? 0) / 1000,
      diameterM: (diameter.value ?? 0) / 1000,
      momentNm: moment.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate bending stress.',
      },
      result: null,
    };
  }
}

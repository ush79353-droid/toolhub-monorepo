import { calculateFraming } from './calculation';
import type {
  FramingFieldErrors,
  FramingInput,
  FramingResult,
} from './types';

export interface FramingValidation {
  isValid: boolean;
  errors: FramingFieldErrors;
  result: FramingResult | null;
}

function parseNum(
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

export function validateFramingInput(input: FramingInput): FramingValidation {
  const L = parseNum(input.wallLengthM);
  const oc = parseNum(input.ocSpacingCm);
  const price = parseNum(input.pricePerStud);
  const waste = parseNum(input.wastePercent);

  if (L.blank && oc.blank && price.blank && waste.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FramingFieldErrors = {};
  if (L.blank || L.invalid || L.value === null || !(L.value > 0)) {
    errors.wallLengthM = 'Enter a positive wall length.';
  }
  if (oc.blank || oc.invalid || oc.value === null || !(oc.value > 0)) {
    errors.ocSpacingCm = 'Enter a positive OC spacing.';
  }
  let wastePercent = 15;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePercent = 'Waste must be zero or positive.';
    } else {
      wastePercent = waste.value;
    }
  }
  let pricePerStud: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerStud = 'Enter a non-negative price.';
    } else {
      pricePerStud = price.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFraming({
      wallLengthM: L.value!,
      ocSpacingCm: oc.value!,
      wastePercent,
      pricePerStud,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate framing.',
      },
      result: null,
    };
  }
}

import { calculateFlooring } from './calculation';
import type {
  FlooringFieldErrors,
  FlooringInput,
  FlooringResult,
} from './types';

export interface FlooringValidation {
  isValid: boolean;
  errors: FlooringFieldErrors;
  result: FlooringResult | null;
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

export function validateFlooringInput(input: FlooringInput): FlooringValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const waste = parseNum(input.wastePercent);
  const price = parseNum(input.pricePerM2);

  if (L.blank && W.blank && waste.blank && price.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FlooringFieldErrors = {};
  if (L.blank || L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.blank || W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  let wastePercent = 5;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePercent = 'Waste must be zero or positive.';
    } else {
      wastePercent = waste.value;
    }
  }
  let pricePerM2: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerM2 = 'Enter a non-negative price.';
    } else {
      pricePerM2 = price.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFlooring({
      lengthM: L.value!,
      widthM: W.value!,
      wastePercent,
      pricePerM2,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate flooring.',
      },
      result: null,
    };
  }
}

import { calculateHorseWeight } from './calculation';
import type {
  HorseWeightFieldErrors,
  HorseWeightInput,
  HorseWeightResult,
} from './types';

export interface HorseWeightValidation {
  isValid: boolean;
  errors: HorseWeightFieldErrors;
  result: HorseWeightResult | null;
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

export function validateHorseWeightInput(
  input: HorseWeightInput,
): HorseWeightValidation {
  const height = parseNum(input.heightCm);
  const neck = parseNum(input.neckCm);
  const girth = parseNum(input.girthCm);
  const length = parseNum(input.lengthCm);

  if (height.blank && neck.blank && girth.blank && length.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: HorseWeightFieldErrors = {};
  if (height.blank || height.invalid || height.value === null || !(height.value > 0)) {
    errors.heightCm = 'Enter positive height (cm).';
  }
  if (neck.blank || neck.invalid || neck.value === null || !(neck.value > 0)) {
    errors.neckCm = 'Enter positive neck circumference (cm).';
  }
  if (girth.blank || girth.invalid || girth.value === null || !(girth.value > 0)) {
    errors.girthCm = 'Enter positive girth (cm).';
  }
  if (length.blank || length.invalid || length.value === null || !(length.value > 0)) {
    errors.lengthCm = 'Enter positive body length (cm).';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateHorseWeight({
      horseType: input.horseType,
      heightCm: height.value!,
      neckCm: neck.value!,
      girthCm: girth.value!,
      lengthCm: length.value!,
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

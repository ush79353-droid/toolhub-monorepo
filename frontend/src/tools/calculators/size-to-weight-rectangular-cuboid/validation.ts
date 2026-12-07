import { calculateSizeToWeight } from './calculation';
import type {
  SizeToWeightFieldErrors,
  SizeToWeightInput,
  SizeToWeightResult,
} from './types';

export interface SizeToWeightValidation {
  isValid: boolean;
  errors: SizeToWeightFieldErrors;
  result: SizeToWeightResult | null;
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

export function validateSizeToWeightInput(
  input: SizeToWeightInput,
): SizeToWeightValidation {
  const L = parseNum(input.lengthCm);
  const W = parseNum(input.widthCm);
  const H = parseNum(input.heightCm);
  const dens = parseNum(input.densityKgM3);

  if (L.blank || W.blank || H.blank || dens.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SizeToWeightFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthCm = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthCm = 'Enter a positive width.';
  }
  if (H.invalid || H.value === null || !(H.value > 0)) {
    errors.heightCm = 'Enter a positive height.';
  }
  if (dens.invalid || dens.value === null || !(dens.value > 0)) {
    errors.densityKgM3 = 'Enter a positive density.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSizeToWeight({
      lengthCm: L.value!,
      widthCm: W.value!,
      heightCm: H.value!,
      densityKgM3: dens.value!,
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

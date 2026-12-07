import { calculateCompost, SURFACE_PRESETS } from './calculation';
import type {
  CompostFieldErrors,
  CompostInput,
  CompostResult,
} from './types';

export interface CompostValidation {
  isValid: boolean;
  errors: CompostFieldErrors;
  result: CompostResult | null;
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

export function validateCompostInput(input: CompostInput): CompostValidation {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const depth = parseNum(input.depthCm);
  const price = parseNum(input.pricePerM3);

  if (length.blank || width.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const preset = SURFACE_PRESETS.find((p) => p.id === input.surfaceType);
  const needsCustomDepth = preset?.depthCm == null;
  if (needsCustomDepth && depth.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CompostFieldErrors = {};
  if (length.invalid || length.value === null || !(length.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (width.invalid || width.value === null || !(width.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (needsCustomDepth) {
    if (depth.invalid || depth.value === null || !(depth.value > 0)) {
      errors.depthCm = 'Enter a positive depth (cm).';
    }
  }
  if (!price.blank && (price.invalid || price.value === null || price.value < 0)) {
    errors.pricePerM3 = 'Enter a non-negative price (PKR/m³).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCompost({
      lengthM: length.value!,
      widthM: width.value!,
      surfaceType: input.surfaceType,
      depthCm: depth.blank ? null : depth.value,
      pricePerM3: price.blank ? null : price.value,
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

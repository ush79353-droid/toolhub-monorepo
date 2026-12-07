import { calculateGravelDriveway } from './calculation';
import type {
  GravelDrivewayFieldErrors,
  GravelDrivewayInput,
  GravelDrivewayResult,
} from './types';

export interface GravelDrivewayValidation {
  isValid: boolean;
  errors: GravelDrivewayFieldErrors;
  result: GravelDrivewayResult | null;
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

export function validateGravelDrivewayInput(
  input: GravelDrivewayInput,
): GravelDrivewayValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const D = parseNum(input.depthCm);
  const dens = parseNum(input.densityTPerM3);
  const price = parseNum(input.pricePerM3);

  if (L.blank || W.blank || D.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GravelDrivewayFieldErrors = {};
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthM = 'Enter a positive length.';
  }
  if (W.invalid || W.value === null || !(W.value > 0)) {
    errors.widthM = 'Enter a positive width.';
  }
  if (D.invalid || D.value === null || !(D.value > 0)) {
    errors.depthCm = 'Enter a positive depth.';
  }

  let densityTPerM3 = 1.25;
  if (!dens.blank) {
    if (dens.invalid || dens.value === null || !(dens.value > 0)) {
      errors.densityTPerM3 = 'Enter a positive density.';
    } else densityTPerM3 = dens.value;
  } else {
    errors.densityTPerM3 = 'Enter density (Omni default 1.25 t/m³).';
  }

  let pricePerM3: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerM3 = 'Enter a non-negative price per m³.';
    } else pricePerM3 = price.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGravelDriveway({
      lengthM: L.value!,
      widthM: W.value!,
      depthCm: D.value!,
      densityTPerM3,
      pricePerM3,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Could not calculate gravel driveway.',
      },
      result: null,
    };
  }
}

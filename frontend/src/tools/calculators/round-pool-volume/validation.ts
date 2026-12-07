import { calculateRoundPoolVolume } from './calculation';
import type {
  RoundPoolVolumeFieldErrors,
  RoundPoolVolumeInput,
  RoundPoolVolumeResult,
} from './types';

export interface RoundPoolVolumeValidation {
  isValid: boolean;
  errors: RoundPoolVolumeFieldErrors;
  result: RoundPoolVolumeResult | null;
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

export function validateRoundPoolVolumeInput(
  input: RoundPoolVolumeInput,
): RoundPoolVolumeValidation {
  const diam = parseNum(input.diameterM);
  const width = parseNum(input.widthM);
  const depth = parseNum(input.depthM);
  const d1 = parseNum(input.depth1M);
  const d2 = parseNum(input.depth2M);
  const price = parseNum(input.waterPricePerL);

  const depthBlank =
    input.poolType === 'aboveGround'
      ? depth.blank
      : d1.blank || d2.blank;
  const widthBlank = input.shape === 'oval' && width.blank;

  if (diam.blank || depthBlank || widthBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RoundPoolVolumeFieldErrors = {};
  if (diam.invalid || diam.value === null || !(diam.value > 0)) {
    errors.diameterM = 'Enter a positive diameter/length.';
  }
  if (input.shape === 'oval') {
    if (width.invalid || width.value === null || !(width.value > 0)) {
      errors.widthM = 'Enter a positive width.';
    }
  }
  if (input.poolType === 'aboveGround') {
    if (depth.invalid || depth.value === null || !(depth.value > 0)) {
      errors.depthM = 'Enter a positive depth.';
    }
  } else {
    if (d1.invalid || d1.value === null || !(d1.value > 0)) {
      errors.depth1M = 'Enter a positive depth 1.';
    }
    if (d2.invalid || d2.value === null || !(d2.value > 0)) {
      errors.depth2M = 'Enter a positive depth 2.';
    }
  }

  let waterPricePerL: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.waterPricePerL = 'Enter a non-negative price.';
    } else waterPricePerL = price.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRoundPoolVolume({
      poolType: input.poolType,
      shape: input.shape,
      diameterM: diam.value!,
      widthM: width.value,
      depthM: depth.value,
      depth1M: d1.value,
      depth2M: d2.value,
      waterPricePerL,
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

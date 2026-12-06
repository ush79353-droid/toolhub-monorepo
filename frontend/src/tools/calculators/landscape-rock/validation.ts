import { calculateLandscapeRock } from './calculation';
import type {
  LandscapeRockFieldErrors,
  LandscapeRockInput,
  LandscapeRockResult,
} from './types';

export interface LandscapeRockValidation {
  isValid: boolean;
  errors: LandscapeRockFieldErrors;
  result: LandscapeRockResult | null;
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

export function validateLandscapeRockInput(
  input: LandscapeRockInput,
): LandscapeRockValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const D = parseNum(input.diameterM);
  const depth = parseNum(input.depthCm);
  const waste = parseNum(input.wastePercent);

  const blankDims =
    input.shape === 'rectangular'
      ? L.blank && W.blank && depth.blank
      : D.blank && depth.blank;
  if (blankDims) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LandscapeRockFieldErrors = {};
  const pos = (
    key: keyof LandscapeRockInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  let lengthM: number | null = null;
  let widthM: number | null = null;
  let diameterM: number | null = null;
  if (input.shape === 'rectangular') {
    lengthM = pos('lengthM', L, 'length');
    widthM = pos('widthM', W, 'width');
  } else {
    diameterM = pos('diameterM', D, 'diameter');
  }
  const depthCm = pos('depthCm', depth, 'depth');

  let wastePercent = 10;
  if (waste.blank) {
    errors.wastePercent = 'Enter waste percent.';
  } else if (waste.invalid || waste.value === null || waste.value < 0) {
    errors.wastePercent = 'Waste percent cannot be negative.';
  } else {
    wastePercent = waste.value;
  }

  if (Object.keys(errors).length > 0 || depthCm === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLandscapeRock({
      shape: input.shape,
      lengthM,
      widthM,
      diameterM,
      depthCm,
      wastePercent,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate landscape rock volume.',
      },
      result: null,
    };
  }
}

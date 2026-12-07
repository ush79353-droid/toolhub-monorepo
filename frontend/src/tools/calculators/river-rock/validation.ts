import { calculateRiverRock } from './calculation';
import type {
  RiverRockFieldErrors,
  RiverRockInput,
  RiverRockResult,
} from './types';

export interface RiverRockValidation {
  isValid: boolean;
  errors: RiverRockFieldErrors;
  result: RiverRockResult | null;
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

export function validateRiverRockInput(
  input: RiverRockInput,
): RiverRockValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const depth = parseNum(input.depthCm);
  const pT = parseNum(input.pricePerTonne);
  const pV = parseNum(input.pricePerM3);

  if (L.blank && W.blank && depth.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RiverRockFieldErrors = {};
  const pos = (
    key: keyof RiverRockInput,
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

  const lengthM = pos('lengthM', L, 'length');
  const widthM = pos('widthM', W, 'width');
  const depthCm = pos('depthCm', depth, 'depth');

  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 0;
  if (wasteParsed.blank) {
    wastePct = 0;
  } else if (
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0
  ) {
    errors.wastePct = 'Enter a non-negative waste percent.';
  } else {
    wastePct = wasteParsed.value;
  }

  let pricePerTonne: number | null = null;
  let pricePerM3: number | null = null;
  if (!pT.blank) {
    if (pT.invalid || pT.value === null || pT.value < 0) {
      errors.pricePerTonne = 'Enter a non-negative price per tonne.';
    } else pricePerTonne = pT.value;
  }
  if (!pV.blank) {
    if (pV.invalid || pV.value === null || pV.value < 0) {
      errors.pricePerM3 = 'Enter a non-negative price per m³.';
    } else pricePerM3 = pV.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    lengthM === null ||
    widthM === null ||
    depthCm === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRiverRock({
      lengthM,
      widthM,
      depthCm,
      wastePct,
      pricePerTonne,
      pricePerM3,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate river rock.',
      },
      result: null,
    };
  }
}

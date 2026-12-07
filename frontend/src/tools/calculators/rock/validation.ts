import { calculateRock } from './calculation';
import type { RockFieldErrors, RockInput, RockResult } from './types';

export interface RockValidation {
  isValid: boolean;
  errors: RockFieldErrors;
  result: RockResult | null;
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

export function validateRockInput(input: RockInput): RockValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  if (L.blank && W.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RockFieldErrors = {};
  const requirePos = (
    key: keyof RockInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const lengthM = requirePos('lengthM', L, 'length');
  const widthM = requirePos('widthM', W, 'width');
  const depthCm = requirePos(
    'depthCm',
    parseNum(input.depthCm),
    'depth',
  );

  let wastePct = 0;
  if (input.includeWaste) {
    const w = parseNum(input.wastePct);
    if (w.blank || w.invalid || w.value === null || w.value < 0) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else {
      wastePct = w.value;
    }
  }

  let pricePerTonne: number | null = null;
  const p = parseNum(input.pricePerTonne);
  if (!p.blank) {
    if (p.invalid || p.value === null || p.value < 0) {
      errors.pricePerTonne = 'Enter a non-negative price per tonne.';
    } else {
      pricePerTonne = p.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRock({
      lengthM: lengthM!,
      widthM: widthM!,
      depthCm: depthCm!,
      wastePct,
      pricePerTonne,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate rock.',
      },
      result: null,
    };
  }
}

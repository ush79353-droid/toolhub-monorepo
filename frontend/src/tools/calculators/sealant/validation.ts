import { calculateSealant } from './calculation';
import type { SealantFieldErrors, SealantInput, SealantResult } from './types';

export interface SealantValidation {
  isValid: boolean;
  errors: SealantFieldErrors;
  result: SealantResult | null;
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

export function validateSealantInput(input: SealantInput): SealantValidation {
  const L = parseNum(input.lengthM);
  if (L.blank && parseNum(input.widthMm).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SealantFieldErrors = {};
  const requirePos = (
    key: keyof SealantInput,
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

  const lengthM = requirePos('lengthM', L, 'seal length');
  const widthMm = requirePos('widthMm', parseNum(input.widthMm), 'width');
  const depthMm = requirePos('depthMm', parseNum(input.depthMm), 'depth');
  const packageMl = requirePos(
    'packageMl',
    parseNum(input.packageMl),
    'package size',
  );

  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 0;
  if (wasteParsed.blank) {
    wastePct = 0;
  } else if (
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0 ||
    wasteParsed.value >= 100
  ) {
    errors.wastePct = 'Enter waste from 0 up to (but not including) 100%.';
  } else {
    wastePct = wasteParsed.value;
  }

  let pricePerPackagePkr: number | null = null;
  const p = parseNum(input.pricePerPackagePkr);
  if (!p.blank) {
    if (p.invalid || p.value === null || p.value < 0) {
      errors.pricePerPackagePkr = 'Enter a non-negative package price.';
    } else {
      pricePerPackagePkr = p.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSealant({
      lengthM: lengthM!,
      widthMm: widthMm!,
      depthMm: depthMm!,
      wastePct,
      packageMl: packageMl!,
      pricePerPackagePkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate sealant.',
      },
      result: null,
    };
  }
}

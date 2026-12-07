import { calculateTonnage } from './calculation';
import {
  TONNAGE_MATERIALS,
  type TonnageFieldErrors,
  type TonnageInput,
  type TonnageResult,
} from './types';

export interface TonnageValidation {
  isValid: boolean;
  errors: TonnageFieldErrors;
  result: TonnageResult | null;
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

function requirePos(
  errors: TonnageFieldErrors,
  key: keyof TonnageInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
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
}

export function validateTonnageInput(input: TonnageInput): TonnageValidation {
  const blank =
    (input.useArea
      ? input.areaM2.trim() === ''
      : input.lengthM.trim() === '' && input.widthM.trim() === '') &&
    input.depthCm.trim() === '';
  if (blank) return { isValid: false, errors: {}, result: null };

  const errors: TonnageFieldErrors = {};
  let areaM2: number | null = null;
  if (input.useArea) {
    areaM2 = requirePos(errors, 'areaM2', input.areaM2, 'area');
  } else {
    const L = requirePos(errors, 'lengthM', input.lengthM, 'length');
    const W = requirePos(errors, 'widthM', input.widthM, 'width');
    if (L != null && W != null) areaM2 = L * W;
  }

  const depthCm = requirePos(errors, 'depthCm', input.depthCm, 'depth');
  const densityKgM3 = requirePos(
    errors,
    'densityKgM3',
    input.densityKgM3,
    'unit weight',
  );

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
  const priceParsed = parseNum(input.pricePerTonne);
  if (!priceParsed.blank) {
    if (
      priceParsed.invalid ||
      priceParsed.value === null ||
      priceParsed.value < 0
    ) {
      errors.pricePerTonne = 'Enter a non-negative price per tonne.';
    } else {
      pricePerTonne = priceParsed.value;
    }
  }

  // Keep material preset consistent when not custom.
  if (input.material !== 'custom') {
    const preset = TONNAGE_MATERIALS.find((m) => m.id === input.material);
    if (!preset) errors.material = 'Select a valid material.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateTonnage({
      areaM2: areaM2!,
      depthM: depthCm! / 100,
      densityKgM3: densityKgM3!,
      wastePct,
      pricePerTonne,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate tonnage.',
      },
      result: null,
    };
  }
}

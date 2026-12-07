import { calculateMortar } from './calculation';
import type { MortarFieldErrors, MortarInput, MortarResult } from './types';

export interface MortarValidation {
  isValid: boolean;
  errors: MortarFieldErrors;
  result: MortarResult | null;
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

export function validateMortarInput(input: MortarInput): MortarValidation {
  const c = parseNum(input.count);
  const y = parseNum(input.yieldPerBag);
  const w = parseNum(input.bagWeightKg);

  if (c.blank || y.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: MortarFieldErrors = {};
  if (c.invalid || c.value === null || !(c.value > 0)) {
    errors.count = 'Enter a positive count.';
  }
  if (y.invalid || y.value === null || !(y.value > 0)) {
    errors.yieldPerBag = 'Enter a positive yield.';
  }
  let bagWeightKg: number | null = null;
  if (!w.blank) {
    if (w.invalid || w.value === null || !(w.value > 0)) {
      errors.bagWeightKg = 'Enter a positive bag weight.';
    } else bagWeightKg = w.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateMortar({
      unit: input.unit,
      count: c.value!,
      yieldPerBag: y.value!,
      bagWeightKg,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate mortar.',
      },
      result: null,
    };
  }
}

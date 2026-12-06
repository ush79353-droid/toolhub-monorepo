import {
  calculateVldl,
  trigFromMgDl,
  trigToMgDl,
} from './calculation';
import type {
  LipidUnit,
  VldlFieldErrors,
  VldlInput,
  VldlResult,
} from './types';

export interface VldlValidation {
  isValid: boolean;
  errors: VldlFieldErrors;
  result: VldlResult | null;
}

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertTrigDisplay(
  raw: string,
  from: LipidUnit,
  to: LipidUnit,
): string {
  if (from === to) return raw;
  const n = Number(raw.trim().replace(/,/g, ''));
  if (!Number.isFinite(n)) return raw;
  return formatMeasure(trigFromMgDl(trigToMgDl(n, from), to));
}

export function validateVldlInput(input: VldlInput): VldlValidation {
  const raw = input.triglycerides.trim();
  if (!raw) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: VldlFieldErrors = {};
  const tg = Number(raw.replace(/,/g, ''));
  if (!Number.isFinite(tg) || tg <= 0) {
    errors.triglycerides = 'Enter triglycerides greater than 0.';
  } else {
    const mg = trigToMgDl(tg, input.unit);
    if (mg > 5000) {
      errors.triglycerides = 'Value looks outside a plausible lab range.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateVldl(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not estimate VLDL.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

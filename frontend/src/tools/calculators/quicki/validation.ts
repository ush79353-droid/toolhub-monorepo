import { calculateQuicki, glucoseToMgDl } from './calculation';
import type { QuickiFieldErrors, QuickiInput, QuickiResult } from './types';

export interface QuickiValidation {
  isValid: boolean;
  errors: QuickiFieldErrors;
  result: QuickiResult | null;
}

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateQuickiInput(input: QuickiInput): QuickiValidation {
  const errors: QuickiFieldErrors = {};
  const ins = parsePositive(input.fastingInsulin);
  const g = parsePositive(input.fastingGlucose);

  if (ins.blank && g.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (ins.blank || ins.invalid || ins.value === null || !(ins.value > 0)) {
    errors.fastingInsulin = 'Enter a positive fasting insulin (µU/mL).';
  }
  if (g.blank || g.invalid || g.value === null || !(g.value > 0)) {
    errors.fastingGlucose = 'Enter a positive fasting glucose.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateQuicki(
    ins.value!,
    glucoseToMgDl(g.value!, input.glucoseUnit),
  );
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute QUICKI.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

import { calculateApri } from './calculation';
import type { ApriFieldErrors, ApriInput, ApriResult } from './types';

export interface ApriValidation {
  isValid: boolean;
  errors: ApriFieldErrors;
  result: ApriResult | null;
}

function parseNumber(raw: string): {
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

export function validateApriInput(input: ApriInput): ApriValidation {
  const errors: ApriFieldErrors = {};
  const ast = parseNumber(input.astLevel);
  const uln = parseNumber(input.astUpperLimit);
  const plt = parseNumber(input.plateletCount);

  if (ast.blank && uln.blank && plt.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  // Defaults may leave ULN filled while AST/plt empty — no result yet.
  if (ast.blank && plt.blank && !uln.blank) {
    if (uln.invalid || uln.value === null || !(uln.value > 0)) {
      errors.astUpperLimit = 'AST upper limit must be positive.';
      return { isValid: false, errors, result: null };
    }
    return { isValid: false, errors: {}, result: null };
  }

  if (ast.blank || ast.invalid || ast.value === null || ast.value < 0) {
    errors.astLevel = 'Enter a non-negative AST level (IU/L).';
  }
  if (uln.blank || uln.invalid || uln.value === null || !(uln.value > 0)) {
    errors.astUpperLimit = 'AST upper limit must be positive.';
  }
  if (plt.blank || plt.invalid || plt.value === null || !(plt.value > 0)) {
    errors.plateletCount = 'Enter a positive platelet count (×10⁹/L).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateApri({
    astLevel: ast.value!,
    astUpperLimit: uln.value!,
    plateletCount: plt.value!,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute APRI.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

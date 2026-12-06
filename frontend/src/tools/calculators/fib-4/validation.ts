import { calculateFib4, plateletsToX10e9PerL } from './calculation';
import type { Fib4FieldErrors, Fib4Input, Fib4Result } from './types';

export interface Fib4Validation {
  isValid: boolean;
  errors: Fib4FieldErrors;
  result: Fib4Result | null;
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

export function validateFib4Input(input: Fib4Input): Fib4Validation {
  const errors: Fib4FieldErrors = {};
  const age = parseNumber(input.ageYears);
  const ast = parseNumber(input.ast);
  const alt = parseNumber(input.alt);
  const plt = parseNumber(input.platelets);

  if (age.blank && ast.blank && alt.blank && plt.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (age.blank || age.invalid || age.value === null || !(age.value > 0)) {
    errors.ageYears = 'Enter a positive age in years.';
  }
  if (ast.blank || ast.invalid || ast.value === null || ast.value < 0) {
    errors.ast = 'Enter a non-negative AST.';
  }
  if (alt.blank || alt.invalid || alt.value === null || !(alt.value > 0)) {
    errors.alt = 'Enter a positive ALT (required under the square root).';
  }
  if (plt.blank || plt.invalid || plt.value === null || !(plt.value > 0)) {
    errors.platelets = 'Enter a positive platelet count.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateFib4({
    ageYears: age.value!,
    ast: ast.value!,
    alt: alt.value!,
    plateletsX10e9: plateletsToX10e9PerL(plt.value!, input.plateletUnit),
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute FIB-4 / APRI.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

import { calculateAstAltRatio } from './calculation';
import type { AstAltFieldErrors, AstAltInput, AstAltResult } from './types';

export interface AstAltValidation {
  isValid: boolean;
  errors: AstAltFieldErrors;
  result: AstAltResult | null;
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

export function validateAstAltInput(input: AstAltInput): AstAltValidation {
  const errors: AstAltFieldErrors = {};
  const ast = parseNumber(input.ast);
  const alt = parseNumber(input.alt);

  if (ast.blank && alt.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (ast.blank || ast.invalid || ast.value === null || ast.value < 0) {
    errors.ast = 'Enter a non-negative AST value.';
  }
  if (alt.blank || alt.invalid || alt.value === null) {
    errors.alt = 'Enter ALT.';
  } else if (alt.value < 0) {
    errors.alt = 'ALT cannot be negative.';
  } else if (!(alt.value > 0)) {
    errors.alt = 'ALT must be greater than zero (ratio undefined at ALT = 0).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateAstAltRatio({ ast: ast.value!, alt: alt.value! });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute AST/ALT ratio.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

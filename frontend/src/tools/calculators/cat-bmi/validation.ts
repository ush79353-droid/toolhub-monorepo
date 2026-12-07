import { calculateCatBmi } from './calculation';
import type {
  CatBmiFieldErrors,
  CatBmiInput,
  CatBmiResult,
} from './types';

export interface CatBmiValidation {
  isValid: boolean;
  errors: CatBmiFieldErrors;
  result: CatBmiResult | null;
}

function parsePositive(raw: string, label: string): number | 'empty' | 'invalid' {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return 'empty';
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) return 'invalid';
  if (value > 500) return 'invalid';
  return value;
}

export function validateCatBmiInput(input: CatBmiInput): CatBmiValidation {
  const rib = parsePositive(input.ribCage, 'rib');
  const leg = parsePositive(input.legLength, 'leg');
  const errors: CatBmiFieldErrors = {};

  if (rib === 'empty' && leg === 'empty') {
    return { isValid: false, errors: {}, result: null };
  }
  if (rib === 'empty') errors.ribCage = 'Enter rib cage circumference.';
  else if (rib === 'invalid')
    errors.ribCage = 'Enter a positive rib cage measurement.';
  if (leg === 'empty') errors.legLength = 'Enter lower back leg length.';
  else if (leg === 'invalid')
    errors.legLength = 'Enter a positive leg length.';

  if (Object.keys(errors).length > 0 || rib === 'empty' || leg === 'empty') {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCatBmi({
      ribCage: rib as number,
      ribUnit: input.ribUnit,
      legLength: leg as number,
      legUnit: input.legUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

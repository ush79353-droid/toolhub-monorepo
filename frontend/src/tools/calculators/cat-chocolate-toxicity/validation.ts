import { calculateCatChocolateToxicity } from './calculation';
import type {
  CatChocolateToxicityFieldErrors,
  CatChocolateToxicityInput,
  CatChocolateToxicityResult,
} from './types';

export interface CatChocolateToxicityValidation {
  isValid: boolean;
  errors: CatChocolateToxicityFieldErrors;
  result: CatChocolateToxicityResult | null;
}

function parsePositive(raw: string): number | 'empty' | 'invalid' {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return 'empty';
  const value = Number(cleaned);
  if (!Number.isFinite(value) || !(value > 0)) return 'invalid';
  return value;
}

export function validateCatChocolateToxicityInput(
  input: CatChocolateToxicityInput,
): CatChocolateToxicityValidation {
  const weight = parsePositive(input.weightKg);
  const amount = parsePositive(input.amountGrams);
  const errors: CatChocolateToxicityFieldErrors = {};

  if (weight === 'empty' && amount === 'empty') {
    return { isValid: false, errors: {}, result: null };
  }
  if (weight === 'empty') errors.weightKg = 'Enter cat weight in kg.';
  else if (weight === 'invalid' || (typeof weight === 'number' && weight > 40))
    errors.weightKg = 'Enter a positive weight in kg (max 40).';
  if (amount === 'empty') errors.amountGrams = 'Enter amount eaten in grams.';
  else if (
    amount === 'invalid' ||
    (typeof amount === 'number' && amount > 5000)
  )
    errors.amountGrams = 'Enter a positive amount in grams.';

  if (
    Object.keys(errors).length > 0 ||
    weight === 'empty' ||
    amount === 'empty' ||
    weight === 'invalid' ||
    amount === 'invalid'
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCatChocolateToxicity({
      weightKg: weight as number,
      chocolateTypeId: input.chocolateTypeId,
      amountGrams: amount as number,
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

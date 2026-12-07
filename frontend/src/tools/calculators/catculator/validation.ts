import { calculateCatculator } from './calculation';
import type { CatculatorInput, CatculatorResult } from './types';

export function validateCatculatorInput(input: CatculatorInput): {
  isValid: boolean;
  result: CatculatorResult;
} {
  const result = calculateCatculator(input);
  return { isValid: result.complete, result };
}

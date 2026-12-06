import { calculateMetabolicSyndrome } from './calculation';
import type {
  MetabolicSyndromeFieldErrors,
  MetabolicSyndromeInput,
  MetabolicSyndromeResult,
} from './types';

export interface MetabolicSyndromeValidation {
  isValid: boolean;
  errors: MetabolicSyndromeFieldErrors;
  result: MetabolicSyndromeResult;
}

export function validateMetabolicSyndromeInput(
  input: MetabolicSyndromeInput,
): MetabolicSyndromeValidation {
  const result = calculateMetabolicSyndrome(input);
  return {
    isValid: true,
    errors: {},
    result,
  };
}
import { calculatePecarn } from './calculation';
import type { PecarnFieldErrors, PecarnInput, PecarnResult } from './types';

export interface PecarnValidation {
  errors: PecarnFieldErrors;
  result: PecarnResult | null;
}

export function validatePecarnInput(input: PecarnInput): PecarnValidation {
  if (input.highRiskPresent === '') {
    return { errors: {}, result: null };
  }
  if (input.highRiskPresent === 'yes') {
    return {
      errors: {},
      result: calculatePecarn({
        ageGroup: input.ageGroup,
        highRiskPresent: 'yes',
        intermediatePresent: null,
      }),
    };
  }
  if (input.intermediatePresent === '') {
    return { errors: {}, result: null };
  }
  return {
    errors: {},
    result: calculatePecarn({
      ageGroup: input.ageGroup,
      highRiskPresent: 'no',
      intermediatePresent: input.intermediatePresent,
    }),
  };
}

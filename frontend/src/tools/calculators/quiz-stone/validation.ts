import { calculateQuizResult } from './calculation';
import type {
  QuizStoneFieldErrors,
  QuizStoneInput,
  QuizStoneResult,
} from './types';

export interface QuizStoneValidation {
  isValid: boolean;
  errors: QuizStoneFieldErrors;
  result: QuizStoneResult;
}

export function validateQuizStoneInput(
  input: QuizStoneInput,
): QuizStoneValidation {
  return {
    isValid: true,
    errors: {},
    result: calculateQuizResult(input),
  };
}

import { calculateQuizResult } from './calculation';
import type { QuizCatAgeInput, QuizCatAgeResult } from './types';

export function validateQuizCatAgeInput(input: QuizCatAgeInput): {
  isValid: boolean;
  result: QuizCatAgeResult;
} {
  const result = calculateQuizResult(input);
  return { isValid: result.complete, result };
}

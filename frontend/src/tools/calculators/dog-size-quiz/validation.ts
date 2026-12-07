import { calculateDogSizeQuiz } from './calculation';
import type {
  DogSizeQuizFieldErrors,
  DogSizeQuizInput,
  DogSizeQuizResult,
} from './types';

export interface DogSizeQuizValidation {
  isValid: boolean;
  errors: DogSizeQuizFieldErrors;
  result: DogSizeQuizResult;
}

export function validateDogSizeQuizInput(
  input: DogSizeQuizInput,
): DogSizeQuizValidation {
  return {
    isValid: true,
    errors: {},
    result: calculateDogSizeQuiz(input),
  };
}

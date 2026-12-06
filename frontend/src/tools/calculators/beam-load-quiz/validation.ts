import { scoreQuiz } from './calculation';
import type {
  BeamLoadQuizFieldErrors,
  BeamLoadQuizInput,
  BeamLoadQuizResult,
} from './types';

export interface BeamLoadQuizValidation {
  isValid: boolean;
  errors: BeamLoadQuizFieldErrors;
  result: BeamLoadQuizResult | null;
}

export function validateBeamLoadQuizInput(
  input: BeamLoadQuizInput,
): BeamLoadQuizValidation {
  const result = scoreQuiz(input.answers);
  if (!input.submitted && !input.showAsYouGo) {
    return {
      isValid: result.allAnswered,
      errors: {},
      result: result.allAnswered
        ? {
            ...result,
            interpretation:
              'All questions answered. Submit or enable show-as-you-go to review.',
          }
        : {
            ...result,
            score: 0,
            interpretation: 'Answer every question before the score is shown.',
          },
    };
  }
  if (!result.allAnswered && input.submitted) {
    return {
      isValid: false,
      errors: { form: 'Answer every question before displaying the score.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

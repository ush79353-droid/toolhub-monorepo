import { calculateEpworth, ITEMS, pointsFromAnswer } from './calculation';
import type {
  EpworthFieldErrors,
  EpworthInput,
  EpworthResult,
} from './types';

export interface EpworthValidation {
  isValid: boolean;
  errors: EpworthFieldErrors;
  result: EpworthResult | null;
  answeredCount: number;
}

export function validateEpworthInput(input: EpworthInput): EpworthValidation {
  let answeredCount = 0;
  for (const key of ITEMS) {
    if (pointsFromAnswer(input[key]) !== null) answeredCount += 1;
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < ITEMS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateEpworth(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer every situation (0–3).' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}

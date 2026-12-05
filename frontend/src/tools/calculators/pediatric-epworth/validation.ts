import {
  calculatePediatricEpworth,
  ITEMS,
  pointsFromAnswer,
} from './calculation';
import type {
  PediatricEpworthFieldErrors,
  PediatricEpworthInput,
  PediatricEpworthResult,
} from './types';

export interface PediatricEpworthValidation {
  isValid: boolean;
  errors: PediatricEpworthFieldErrors;
  result: PediatricEpworthResult | null;
  answeredCount: number;
}

export function validatePediatricEpworthInput(
  input: PediatricEpworthInput,
): PediatricEpworthValidation {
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

  const result = calculatePediatricEpworth(input);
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

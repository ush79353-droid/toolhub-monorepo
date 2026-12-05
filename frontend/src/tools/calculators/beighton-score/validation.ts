import {
  calculateBeighton,
  MANEUVERS,
  pointsFromAnswer,
} from './calculation';
import type {
  BeightonFieldErrors,
  BeightonInput,
  BeightonResult,
} from './types';

export interface BeightonValidation {
  isValid: boolean;
  errors: BeightonFieldErrors;
  result: BeightonResult | null;
  answeredCount: number;
}

export function validateBeightonInput(
  input: BeightonInput
): BeightonValidation {
  let answeredCount = 0;
  for (const key of MANEUVERS) {
    const pts = pointsFromAnswer(input[key]);
    if (pts !== null) answeredCount += 1;
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }

  if (answeredCount < MANEUVERS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateBeighton(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer every maneuver (Yes or No).' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}

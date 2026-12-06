import { calculateChildPugh } from './calculation';
import type {
  ChildPughFieldErrors,
  ChildPughInput,
  ChildPughResult,
  ScorePoint,
} from './types';

export interface ChildPughValidation {
  isValid: boolean;
  errors: ChildPughFieldErrors;
  result: ChildPughResult | null;
}

function isPoint(value: ScorePoint | null): value is ScorePoint {
  return value === 1 || value === 2 || value === 3;
}

export function validateChildPughInput(
  input: ChildPughInput,
): ChildPughValidation {
  const fields = [
    input.bilirubin,
    input.albumin,
    input.inr,
    input.ascites,
    input.encephalopathy,
  ];

  if (fields.every((f) => f === null)) {
    return { isValid: false, errors: {}, result: null };
  }

  if (!fields.every(isPoint)) {
    return {
      isValid: false,
      errors: { form: 'Select one option in each of the five categories.' },
      result: null,
    };
  }

  const result = calculateChildPugh({
    bilirubin: input.bilirubin!,
    albumin: input.albumin!,
    inr: input.inr!,
    ascites: input.ascites!,
    encephalopathy: input.encephalopathy!,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Child–Pugh score.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}

import { calculateApgarScore } from './calculation';
import type {
  ApgarScoreFieldErrors,
  ApgarScoreInput,
  ApgarScoreResult,
} from './types';

export interface ApgarScoreValidation {
  errors: ApgarScoreFieldErrors;
  result: ApgarScoreResult | null;
}

const FIELDS = [
  'appearance',
  'pulse',
  'grimace',
  'activity',
  'respiration',
] as const;

/**
 * Score appears only after all five groups are answered.
 * Leaving a group blank is distinct from selecting the 0-point option.
 */
export function validateApgarScoreInput(
  input: ApgarScoreInput,
): ApgarScoreValidation {
  const errors: ApgarScoreFieldErrors = {};
  for (const field of FIELDS) {
    if (input[field] == null) {
      errors[field] = 'Select one option.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  return { errors: {}, result: calculateApgarScore(input) };
}

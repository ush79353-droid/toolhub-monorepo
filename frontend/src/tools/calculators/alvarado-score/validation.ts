import { calculateAlvaradoScore } from './calculation';
import type {
  AlvaradoScoreFieldErrors,
  AlvaradoScoreInput,
  AlvaradoScoreResult,
} from './types';

export interface AlvaradoScoreValidation {
  errors: AlvaradoScoreFieldErrors;
  result: AlvaradoScoreResult | null;
}

/**
 * Score is available once temperature and WBC radios are answered.
 * Unanswered radios are distinct from selecting the normal / no-leukocytosis option.
 */
export function validateAlvaradoScoreInput(
  input: AlvaradoScoreInput,
): AlvaradoScoreValidation {
  const errors: AlvaradoScoreFieldErrors = {};
  if (input.fever == null) {
    errors.fever = 'Select a temperature finding.';
  }
  if (input.leukocytosis == null) {
    errors.leukocytosis = 'Select a white blood count finding.';
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  return { errors: {}, result: calculateAlvaradoScore(input) };
}

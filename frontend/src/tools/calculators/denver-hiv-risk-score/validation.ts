import { calculateDenverHivRiskScore } from './calculation';
import type {
  DenverHivRiskScoreFieldErrors,
  DenverHivRiskScoreInput,
  DenverHivRiskScoreResult,
} from './types';

export interface DenverHivRiskScoreValidation {
  errors: DenverHivRiskScoreFieldErrors;
  result: DenverHivRiskScoreResult;
}

/** All fields have defaults; always scores. */
export function validateDenverHivRiskScoreInput(
  input: DenverHivRiskScoreInput,
): DenverHivRiskScoreValidation {
  return { errors: {}, result: calculateDenverHivRiskScore(input) };
}

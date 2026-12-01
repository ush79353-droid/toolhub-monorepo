import { calculateRevisedTraumaScore } from './calculation';
import type {
  RevisedTraumaScoreFieldErrors,
  RevisedTraumaScoreInput,
  RevisedTraumaScoreResult,
} from './types';

export interface RevisedTraumaScoreValidation {
  errors: RevisedTraumaScoreFieldErrors;
  result: RevisedTraumaScoreResult | null;
}

export function validateRevisedTraumaScoreInput(
  input: RevisedTraumaScoreInput,
): RevisedTraumaScoreValidation {
  if (input.gcsCode === '' || input.sbpCode === '' || input.rrCode === '') {
    return { errors: {}, result: null };
  }
  return {
    errors: {},
    result: calculateRevisedTraumaScore(
      Number(input.gcsCode),
      Number(input.sbpCode),
      Number(input.rrCode),
    ),
  };
}

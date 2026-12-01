import { calculateQsofaScore } from './calculation';
import type {
  QsofaScoreFieldErrors,
  QsofaScoreInput,
  QsofaScoreResult,
} from './types';

export interface QsofaScoreValidation {
  errors: QsofaScoreFieldErrors;
  result: QsofaScoreResult | null;
}

export function validateQsofaScoreInput(
  input: QsofaScoreInput,
): QsofaScoreValidation {
  if (
    input.gcsAltered === '' ||
    input.rrHigh === '' ||
    input.sbpLow === ''
  ) {
    return { errors: {}, result: null };
  }
  return {
    errors: {},
    result: calculateQsofaScore({
      gcsAltered: input.gcsAltered === 'yes',
      rrHigh: input.rrHigh === 'yes',
      sbpLow: input.sbpLow === 'yes',
    }),
  };
}

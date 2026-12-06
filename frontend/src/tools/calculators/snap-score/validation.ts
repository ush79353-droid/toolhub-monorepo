import { calculateSnapScore, SNAP_ITEM_COUNT } from './calculation';
import type {
  SnapScoreFieldErrors,
  SnapScoreInput,
  SnapScoreResult,
} from './types';
import { SNAP_SCORE_FIELDS } from './types';

export interface SnapScoreValidation {
  isValid: boolean;
  errors: SnapScoreFieldErrors;
  result: SnapScoreResult | null;
  answeredCount: number;
}

export function countAnswered(input: SnapScoreInput): number {
  return SNAP_SCORE_FIELDS.filter((key) => input[key] !== null).length;
}

export function validateSnapScoreInput(
  input: SnapScoreInput,
): SnapScoreValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (answeredCount < SNAP_ITEM_COUNT) {
    return {
      isValid: false,
      errors: {
        form: `Answer all ${SNAP_ITEM_COUNT} SNAP-IV items to compute subscale scores. Each dropdown defaults to Select.`,
      },
      result: null,
      answeredCount,
    };
  }

  const allValidScores = SNAP_SCORE_FIELDS.every((key) => {
    const v = input[key];
    return v === 0 || v === 1 || v === 2 || v === 3;
  });

  if (!allValidScores) {
    return {
      isValid: false,
      errors: { form: 'Could not compute SNAP-IV scores.' },
      result: null,
      answeredCount,
    };
  }

  const result = calculateSnapScore(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute SNAP-IV scores.' },
      result: null,
      answeredCount,
    };
  }

  return { isValid: true, errors: {}, result, answeredCount };
}
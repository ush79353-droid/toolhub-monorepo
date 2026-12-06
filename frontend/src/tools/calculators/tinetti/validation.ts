import { answeredCount, calculateTinetti, TOTAL_ITEM_COUNT } from './calculation';
import type {
  TinettiFieldErrors,
  TinettiInput,
  TinettiResult,
} from './types';

export function validateTinettiInput(input: TinettiInput): {
  errors: TinettiFieldErrors;
  result: TinettiResult | null;
  answeredCount: number;
} {
  const count = answeredCount(input);
  const errors: TinettiFieldErrors = {};
  const result = count === TOTAL_ITEM_COUNT ? calculateTinetti(input) : null;
  if (count > 0 && count < TOTAL_ITEM_COUNT) {
    errors.form = `Answered ${count} of ${TOTAL_ITEM_COUNT} observations.`;
  }
  return { errors, result, answeredCount: count };
}
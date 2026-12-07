import { generateWingdingsResult } from './calculation';
import type {
  WdFieldErrors,
  WingdingsInput,
  WingdingsResult,
} from './types';

export function evaluateWingdings(input: WingdingsInput): {
  errors: WdFieldErrors;
  result: WingdingsResult | null;
} {
  const errors: WdFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateWingdingsResult(input.text, input.mode),
  };
}

import { generateSmallTextResult } from './calculation';
import type {
  StFieldErrors,
  SmallTextInput,
  SmallTextResult,
} from './types';

export function evaluateSmallText(input: SmallTextInput): {
  errors: StFieldErrors;
  result: SmallTextResult | null;
} {
  const errors: StFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateSmallTextResult(input.text),
  };
}

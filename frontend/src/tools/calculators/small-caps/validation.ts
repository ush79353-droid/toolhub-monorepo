import { generateSmallCapsResult } from './calculation';
import type {
  SmcFieldErrors,
  SmallCapsInput,
  SmallCapsResult,
} from './types';

export function evaluateSmallCaps(input: SmallCapsInput): {
  errors: SmcFieldErrors;
  result: SmallCapsResult | null;
} {
  const errors: SmcFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateSmallCapsResult(input.text),
  };
}

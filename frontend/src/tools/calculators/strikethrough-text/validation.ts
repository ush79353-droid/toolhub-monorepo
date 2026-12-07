import { generateStrikethroughResult } from './calculation';
import type {
  SkFieldErrors,
  StrikethroughInput,
  StrikethroughResult,
} from './types';

export function evaluateStrikethrough(input: StrikethroughInput): {
  errors: SkFieldErrors;
  result: StrikethroughResult | null;
} {
  const errors: SkFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateStrikethroughResult(input.text),
  };
}

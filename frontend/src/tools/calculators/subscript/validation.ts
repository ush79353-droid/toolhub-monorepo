import { generateSubscriptResult } from './calculation';
import type {
  SubFieldErrors,
  SubscriptGeneratorInput,
  SubscriptGeneratorResult,
} from './types';

export function evaluateSubscript(input: SubscriptGeneratorInput): {
  errors: SubFieldErrors;
  result: SubscriptGeneratorResult | null;
} {
  const errors: SubFieldErrors = {};

  if (input.subscriptText === '' && input.superscriptText === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateSubscriptResult(
      input.subscriptText,
      input.superscriptText
    ),
  };
}

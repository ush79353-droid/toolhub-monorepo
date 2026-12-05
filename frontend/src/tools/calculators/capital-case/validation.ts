import { generateCapitalCaseResult } from './calculation';
import {
  effectiveCaseStyle,
  type CapitalCaseInput,
  type CapitalCaseResult,
  type CcFieldErrors,
} from './types';

export function evaluateCapitalCase(input: CapitalCaseInput): {
  errors: CcFieldErrors;
  result: CapitalCaseResult | null;
} {
  const errors: CcFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  const style = effectiveCaseStyle(input);
  return {
    errors,
    result: generateCapitalCaseResult(input.text, style),
  };
}

import { generateTitleCaseResult } from './calculation';
import type {
  TcFieldErrors,
  TitleCaseInput,
  TitleCaseResult,
} from './types';

export function evaluateTitleCase(input: TitleCaseInput): {
  errors: TcFieldErrors;
  result: TitleCaseResult | null;
} {
  const errors: TcFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateTitleCaseResult(
      input.text,
      input.caseType,
      input.titleStyle
    ),
  };
}

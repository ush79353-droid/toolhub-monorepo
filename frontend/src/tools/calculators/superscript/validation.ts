import { generateSuperscriptResult } from './calculation';
import type {
  SupFieldErrors,
  SuperscriptGeneratorInput,
  SuperscriptGeneratorResult,
} from './types';

export function evaluateSuperscript(input: SuperscriptGeneratorInput): {
  errors: SupFieldErrors;
  result: SuperscriptGeneratorResult | null;
} {
  const errors: SupFieldErrors = {};

  if (input.superscriptText === '' && input.subscriptText === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateSuperscriptResult(
      input.superscriptText,
      input.subscriptText
    ),
  };
}

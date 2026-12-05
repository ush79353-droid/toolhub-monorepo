import { generateSentenceCaseResult } from './calculation';
import type {
  ScFieldErrors,
  SentenceCaseInput,
  SentenceCaseResult,
} from './types';

export function evaluateSentenceCase(input: SentenceCaseInput): {
  errors: ScFieldErrors;
  result: SentenceCaseResult | null;
} {
  const errors: ScFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateSentenceCaseResult(
      input.text,
      input.capitalizeEverySentence
    ),
  };
}

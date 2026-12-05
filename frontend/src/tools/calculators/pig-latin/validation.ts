import { calculatePigLatin } from './calculation';
import {
  MAX_INPUT_CHARS,
  type PigLatinFieldErrors,
  type PigLatinInput,
  type PigLatinResult,
} from './types';

export function evaluatePigLatin(input: PigLatinInput): {
  errors: PigLatinFieldErrors;
  result: PigLatinResult | null;
} {
  const errors: PigLatinFieldErrors = {};
  if (input.text.length > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the maximum of ${MAX_INPUT_CHARS.toLocaleString('en-US')} characters. Shorten your input — it is not truncated automatically.`;
    return { errors, result: null };
  }

  const result = calculatePigLatin({
    text: input.text,
    vowelSuffix: input.vowelSuffix,
    preserveCapitalization: input.preserveCapitalization,
    preservePunctuation: input.preservePunctuation,
    splitHyphens: input.splitHyphens,
  });

  return { errors, result };
}

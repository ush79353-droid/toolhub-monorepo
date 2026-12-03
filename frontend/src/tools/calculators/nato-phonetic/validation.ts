import { translateNato } from './calculation';
import {
  MAX_INPUT_CHARS,
  type NatoPhoneticFieldErrors,
  type NatoPhoneticInput,
  type NatoPhoneticResult,
} from './types';

export function evaluateNatoPhonetic(input: NatoPhoneticInput): {
  errors: NatoPhoneticFieldErrors;
  result: NatoPhoneticResult | null;
} {
  const errors: NatoPhoneticFieldErrors = {};
  const codePoints = [...input.text].length;

  if (codePoints > MAX_INPUT_CHARS) {
    errors.text = `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit.`;
    return { errors, result: null };
  }

  const result = translateNato({
    text: input.text,
    direction: input.direction,
    digitStyle: input.digitStyle,
    wordSeparator: input.wordSeparator,
    punctuationMode: input.punctuationMode,
    unknownTokenMode: input.unknownTokenMode,
    outputCase: input.outputCase,
  });

  if (!result.success && input.unknownTokenMode === 'strict') {
    errors.text =
      result.warnings[0] ??
      'Unknown NATO tokens — switch to lenient mode or fix the input.';
  }

  return { errors, result };
}

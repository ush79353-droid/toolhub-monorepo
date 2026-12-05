import { convertHexToText, generateHexToTextResult } from './calculation';
import type {
  HexToTextInput,
  HexToTextResult,
  HttFieldErrors,
} from './types';

export function evaluateHexToText(input: HexToTextInput): {
  errors: HttFieldErrors;
  result: HexToTextResult | null;
} {
  const errors: HttFieldErrors = {};

  if (input.hex.trim() === '') {
    return { errors, result: null };
  }

  const converted = convertHexToText(input.hex, input.encoding);
  if ('error' in converted) {
    errors.hex = converted.error;
    return { errors, result: null };
  }

  return {
    errors,
    result: generateHexToTextResult(
      input.encoding,
      converted.text,
      converted.pairs,
      converted.decimals
    ),
  };
}

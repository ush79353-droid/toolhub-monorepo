import { generateT9Result } from './calculation';
import type {
  T9FieldErrors,
  T9ToTextInput,
  T9ToTextResult,
} from './types';

export function evaluateT9ToText(input: T9ToTextInput): {
  errors: T9FieldErrors;
  result: T9ToTextResult | null;
} {
  const errors: T9FieldErrors = {};
  const source =
    input.mode === 't9-to-text' ? input.t9Input : input.textInput;

  if (source === '') {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateT9Result(
      input.mode,
      input.t9Input,
      input.textInput,
      input.selectedAlternatives
    ),
  };
}

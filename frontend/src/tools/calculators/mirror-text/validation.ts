import { convertMirrorText } from './calculation';
import type {
  MirrorTextInput,
  MirrorTextResult,
  MtFieldErrors,
} from './types';

export function evaluateMirrorText(input: MirrorTextInput): {
  errors: MtFieldErrors;
  result: MirrorTextResult | null;
} {
  const errors: MtFieldErrors = {};
  if (input.text === '') {
    return { errors, result: null };
  }
  return {
    errors,
    result: convertMirrorText(input.text, input.mode),
  };
}

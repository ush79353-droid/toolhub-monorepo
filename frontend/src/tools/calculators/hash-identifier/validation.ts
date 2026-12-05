import { classifyHashInput } from './calculation';
import type {
  HashIdentifierInput,
  HashIdentifierResult,
  HiFieldErrors,
} from './types';

export function evaluateHashIdentifier(input: HashIdentifierInput): {
  errors: HiFieldErrors;
  result: HashIdentifierResult | null;
} {
  const errors: HiFieldErrors = {};

  if (input.mode === 'generate') {
    // Generation is async in the UI; sync path only validates presence.
    if (input.generateText === '') {
      errors.generateText = 'Please enter text to hash.';
      return { errors, result: null };
    }
    return { errors, result: null };
  }

  if (input.hashText.trim() === '') {
    return { errors, result: null };
  }

  const result = classifyHashInput(input.hashText);
  if (!result) {
    return { errors, result: null };
  }

  if (
    result.statusLabel === 'Invalid or unsupported format' &&
    result.candidates.length === 0 &&
    !result.hexValid
  ) {
    // Still return result so UI can show the message (not a field error)
  }

  return { errors, result };
}

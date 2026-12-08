import { convertTextToHex } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type TextToHexFieldErrors,
  type TextToHexInput,
  type TextToHexResult,
} from './types';

export function validateTextToHexInput(
  input: TextToHexInput,
): TextToHexFieldErrors {
  const errors: TextToHexFieldErrors = {};
  if (input.separator === 'custom' && input.customSeparator.length > 8) {
    errors.customSeparator = 'Custom separator must be at most 8 characters.';
  }
  return errors;
}

export function evaluateTextToHex(input: TextToHexInput): {
  errors: TextToHexFieldErrors;
  result: TextToHexResult | null;
} {
  const errors = validateTextToHexInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (input.text === '') {
    return {
      errors: {},
      result: {
        hex: '',
        bytes: [],
        byteCount: 0,
        characterCount: 0,
        codePointCount: 0,
        encoding: input.encoding,
        separatorLabel: input.separator,
        empty: true,
        summaryText: 'Empty input',
      },
    };
  }

  const converted = convertTextToHex(
    input.text,
    input.encoding,
    input.separator,
    input.customSeparator,
  );
  if (!converted.ok) {
    return { errors: { text: converted.error }, result: null };
  }
  return { errors: {}, result: converted.result };
}

export function resetTextToHex(): TextToHexInput {
  return createDefaultInput();
}

export function clearTextToHex(): TextToHexInput {
  return createBlankInput();
}

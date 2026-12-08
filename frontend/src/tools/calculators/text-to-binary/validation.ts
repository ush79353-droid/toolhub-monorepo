import { convertTextToBinary } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type TextToBinaryFieldErrors,
  type TextToBinaryInput,
  type TextToBinaryResult,
} from './types';

export function validateTextToBinaryInput(
  input: TextToBinaryInput,
): TextToBinaryFieldErrors {
  const errors: TextToBinaryFieldErrors = {};
  if (input.separator === 'custom' && input.customSeparator.length > 8) {
    errors.customSeparator = 'Custom separator must be at most 8 characters.';
  }
  return errors;
}

export function evaluateTextToBinary(input: TextToBinaryInput): {
  errors: TextToBinaryFieldErrors;
  result: TextToBinaryResult | null;
} {
  const errors = validateTextToBinaryInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (input.text === '') {
    return {
      errors: {},
      result: {
        binary: '',
        bytes: [],
        byteCount: 0,
        bitCount: 0,
        characterCount: 0,
        codePointCount: 0,
        encoding: input.encoding,
        separatorLabel: input.separator,
        empty: true,
        summaryText: 'Empty input',
      },
    };
  }

  const converted = convertTextToBinary(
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

export function resetTextToBinary(): TextToBinaryInput {
  return createDefaultInput();
}

export function clearTextToBinary(): TextToBinaryInput {
  return createBlankInput();
}

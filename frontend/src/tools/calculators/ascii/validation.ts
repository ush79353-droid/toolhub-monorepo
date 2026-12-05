import {
  decodeAsciiToText,
  encodeTextToAscii,
  formatValue,
  generateAsciiResult,
  joinWithSeparator,
} from './calculation';
import type {
  AsciiFieldErrors,
  AsciiInput,
  AsciiResult,
} from './types';

export function evaluateAscii(input: AsciiInput): {
  errors: AsciiFieldErrors;
  result: AsciiResult | null;
} {
  const errors: AsciiFieldErrors = {};

  if (input.text === '') {
    return { errors, result: null };
  }

  if (input.mode === 'encode') {
    const encoded = encodeTextToAscii({
      text: input.text,
      base: input.base,
      separator: input.separator,
      hexCase: input.hexCase,
      hexPrefix: input.hexPrefix,
      charset: input.charset,
    });
    if ('error' in encoded) {
      errors.text = encoded.error;
      return { errors, result: null };
    }
    return {
      errors,
      result: generateAsciiResult({
        mode: 'encode',
        base: input.base,
        output: encoded.output,
        decodedText: null,
        rows: encoded.rows,
      }),
    };
  }

  const decoded = decodeAsciiToText({
    raw: input.text,
    base: input.base,
    charset: input.charset,
  });
  if ('error' in decoded) {
    errors.text = decoded.error;
    return { errors, result: null };
  }

  // Also show the normalized numeric stream in the selected base
  const normalized = joinWithSeparator(
    decoded.codes.map((c) =>
      formatValue(c, input.base, input.hexCase, input.hexPrefix)
    ),
    input.separator === 'none' ? 'space' : input.separator
  );

  return {
    errors,
    result: generateAsciiResult({
      mode: 'decode',
      base: input.base,
      output: normalized,
      decodedText: decoded.text,
      rows: decoded.rows,
    }),
  };
}

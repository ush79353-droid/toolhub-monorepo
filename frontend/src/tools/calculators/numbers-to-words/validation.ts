/**
 * Numbers to Words — validation + evaluate.
 */

import { numberToWords, parseNumericInput } from './calculation';
import type {
  NumbersToWordsFieldErrors,
  NumbersToWordsInput,
  NumbersToWordsResult,
} from './types';

export function validateNumbersToWordsInputs(input: NumbersToWordsInput): {
  ok: boolean;
  errors: NumbersToWordsFieldErrors;
} {
  const errors: NumbersToWordsFieldErrors = {};
  const t = input.raw.trim();
  if (t === '') {
    return { ok: false, errors: {} }; // empty → no result, no harsh error
  }
  const parsed = parseNumericInput(input.raw, input.numbering);
  if (!parsed.ok) {
    errors.raw = parsed.message;
  } else if (input.mode === 'check' && parsed.parsed.negative) {
    errors.raw = 'Negative amounts are not used in check-writing mode.';
  } else if (
    input.mode === 'check' &&
    parsed.parsed.decimalDigits != null &&
    parsed.parsed.decimalDigits.length > 2
  ) {
    // most currencies here use 2; still validate via currency in evaluate
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateNumbersToWords(input: NumbersToWordsInput): {
  errors: NumbersToWordsFieldErrors;
  result: NumbersToWordsResult | null;
} {
  if (input.raw.trim() === '') {
    return { errors: {}, result: null };
  }

  const { ok, errors } = validateNumbersToWordsInputs(input);
  if (!ok) return { errors, result: null };

  const parsed = parseNumericInput(input.raw, input.numbering);
  if (!parsed.ok) {
    return { errors: { raw: parsed.message }, result: null };
  }

  try {
    if (
      input.mode === 'check' &&
      parsed.parsed.decimalDigits != null &&
      parsed.parsed.decimalDigits.length > 2
    ) {
      return {
        errors: {
          raw: `Check amounts for ${input.currency} allow at most 2 decimal places.`,
        },
        result: null,
      };
    }

    const result = numberToWords(parsed.parsed, {
      mode: input.mode,
      numbering: input.numbering,
      english: input.english,
      hyphenate: input.hyphenate,
      decimalMode: input.decimalMode,
      letterCase: input.letterCase,
      currency: input.currency,
      checkMinorStyle: input.checkMinorStyle,
    });
    return { errors: {}, result };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Conversion failed.',
      },
      result: null,
    };
  }
}

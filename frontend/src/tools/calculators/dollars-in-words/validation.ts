/**
 * Dollars in Words — validation (pure).
 */

import { convertAmountToWords } from './calculation';
import { CURRENCIES, type CurrencyCode } from './types';
import type {
  DollarsInWordsFieldErrors,
  DollarsInWordsInput,
  DollarsInWordsResult,
} from './types';

export function validateDollarsInWordsInputs(input: DollarsInWordsInput): {
  ok: boolean;
  errors: DollarsInWordsFieldErrors;
} {
  const errors: DollarsInWordsFieldErrors = {};

  if (!(input.currency in CURRENCIES)) {
    errors.currency = 'Unsupported currency.';
  }

  const meta = CURRENCIES[input.currency as CurrencyCode];
  if (
    meta &&
    input.format === 'fractional' &&
    !meta.supportsFractional
  ) {
    errors.format =
      'Fractional cents format is not available for this currency.';
  }

  if (input.amount.trim() === '') {
    // empty is ok for idle UI — not an error until they type; evaluate returns null
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateDollarsInWords(input: DollarsInWordsInput): {
  errors: DollarsInWordsFieldErrors;
  result: DollarsInWordsResult | null;
} {
  const { ok, errors } = validateDollarsInWordsInputs(input);
  if (!ok) return { errors, result: null };

  if (input.amount.trim() === '') {
    return { errors: {}, result: null };
  }

  const { result, error } = convertAmountToWords({
    amountRaw: input.amount,
    currency: input.currency,
    letterCase: input.letterCase,
    format: input.format,
    numbering: input.numbering,
    allowRound: input.allowRound,
  });

  if (error || !result) {
    return {
      errors: { amount: error ?? 'Unable to convert this amount.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

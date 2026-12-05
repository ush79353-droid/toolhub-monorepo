import { getCountryPayGapData } from '../gender-pay-gap/country-data';
import { generatePayGapResult } from './calculation';
import {
  PAY_FREQUENCY_OPTIONS,
  type PayFrequency,
  type PayGapFieldErrors,
  type PayGapInput,
  type PayGapResult,
} from './types';

const MAX_EARNINGS = 1e12;

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

function isFrequency(v: string): v is PayFrequency {
  return PAY_FREQUENCY_OPTIONS.some((o) => o.id === v);
}

export function evaluatePayGap(input: PayGapInput): {
  errors: PayGapFieldErrors;
  result: PayGapResult | null;
} {
  const errors: PayGapFieldErrors = {};

  if (!getCountryPayGapData(input.countryId)) {
    errors.countryId = 'Please select a valid country.';
  }
  if (!isFrequency(input.frequency)) {
    errors.frequency = 'Please select a pay frequency.';
  }

  const men = parseNumber(input.menEarnings);
  if (men.blank) errors.menEarnings = 'Please enter men’s average earnings.';
  else if (men.invalid || men.value == null) {
    errors.menEarnings = 'Please enter a valid amount.';
  } else if (!(men.value > 0)) {
    errors.menEarnings = 'Men’s earnings must be greater than zero.';
  } else if (men.value > MAX_EARNINGS) {
    errors.menEarnings = 'Amount is too large.';
  }

  const women = parseNumber(input.womenEarnings);
  if (women.blank) {
    errors.womenEarnings = 'Please enter women’s average earnings.';
  } else if (women.invalid || women.value == null) {
    errors.womenEarnings = 'Please enter a valid amount.';
  } else if (women.value < 0) {
    errors.womenEarnings = 'Women’s earnings cannot be negative.';
  } else if (women.value > MAX_EARNINGS) {
    errors.womenEarnings = 'Amount is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generatePayGapResult({
        countryId: input.countryId,
        frequency: input.frequency,
        menEarnings: men.value!,
        womenEarnings: women.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate the pay gap.' },
      result: null,
    };
  }
}

import { getCountryPayGapData } from './country-data';
import { calculateGenderPayGap } from './calculation';
import {
  countryDefaultPayGap,
  type GenderPayGapFieldErrors,
  type GenderPayGapInput,
  type GenderPayGapResult,
} from './types';

const MAX_SALARY = 1e12;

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

export function validateSalaryInput(raw: string): string | undefined {
  const p = parseNumber(raw);
  if (p.blank) return 'Please enter your salary.';
  if (p.invalid || p.value == null) return 'Please enter a valid salary.';
  if (p.value <= 0) return 'Salary must be greater than zero.';
  if (p.value > MAX_SALARY) return 'Salary is too large.';
  return undefined;
}

export function validatePayGapInput(raw: string): string | undefined {
  const p = parseNumber(raw);
  if (p.blank) return 'Please enter a pay-gap percentage.';
  if (p.invalid || p.value == null) {
    return 'Please enter a valid pay-gap percentage.';
  }
  if (p.value >= 100) {
    return 'Pay gap must be less than 100% for this comparison model.';
  }
  if (p.value <= -100) {
    return 'Pay gap must be greater than −100%.';
  }
  return undefined;
}

export function evaluateGenderPayGap(input: GenderPayGapInput): {
  errors: GenderPayGapFieldErrors;
  result: GenderPayGapResult | null;
} {
  const errors: GenderPayGapFieldErrors = {};
  const country = getCountryPayGapData(input.countryId);
  if (!country) {
    return {
      errors: { form: 'Please select a valid country.' },
      result: null,
    };
  }

  if (input.gender !== 'women' && input.gender !== 'men') {
    return {
      errors: { form: 'Please select Women or Men.' },
      result: null,
    };
  }

  const gapError = validatePayGapInput(input.payGap);
  if (gapError) errors.payGap = gapError;

  const salaryError = validateSalaryInput(input.salary);
  if (salaryError) errors.salary = salaryError;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateGenderPayGap({
        countryId: input.countryId,
        payGapPercent: Number(input.payGap.trim().replace(/,/g, '')),
        payGapManual: input.payGapManual,
        gender: input.gender,
        salary: Number(input.salary.trim().replace(/,/g, '')),
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate the gender pay gap comparison.' },
      result: null,
    };
  }
}

/** Apply country change: load sourced % unless user already overrode. */
export function applyCountryChange(
  input: GenderPayGapInput,
  nextCountryId: string
): GenderPayGapInput {
  const nextDefault = countryDefaultPayGap(nextCountryId);
  if (input.payGapManual) {
    return { ...input, countryId: nextCountryId };
  }
  return {
    ...input,
    countryId: nextCountryId,
    payGap: nextDefault,
    payGapManual: false,
  };
}

export function applyPayGapEdit(
  input: GenderPayGapInput,
  nextPayGap: string
): GenderPayGapInput {
  const countryDefault = countryDefaultPayGap(input.countryId);
  const normalized = nextPayGap.trim();
  const defaultNormalized = countryDefault.trim();
  const manual =
    normalized !== defaultNormalized ||
    (defaultNormalized === '' && normalized !== '');
  return {
    ...input,
    payGap: nextPayGap,
    payGapManual: manual,
  };
}

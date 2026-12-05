import { isSupportedCurrency } from '@/tools/shared/currency';
import { generateHiringComparison } from './calculation';
import type {
  ExpertVsFresherFieldErrors,
  ExpertVsFresherInput,
  ExpertVsFresherResult,
} from './types';

const MAX_MONEY = 1e12;
const MAX_MONTHS = 600;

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

/** Money: blank → 0; must be finite and ≥ 0. */
function parseMoney(
  raw: string,
  label: string,
  allowBlankAsZero: boolean
): { value: number | null; error?: string } {
  const p = parseNumber(raw);
  if (p.blank) {
    if (allowBlankAsZero) return { value: 0 };
    return { value: null, error: `Please enter ${label}.` };
  }
  if (p.invalid || p.value == null) {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  if (p.value < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  if (p.value > MAX_MONEY) {
    return { value: null, error: `${label} is too large.` };
  }
  return { value: p.value };
}

function parsePositiveMonths(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNumber(raw);
  if (p.blank) return { value: null, error: `Please enter ${label}.` };
  if (p.invalid || p.value == null) {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  if (!Number.isInteger(p.value) || p.value <= 0) {
    return {
      value: null,
      error: `${label} must be a positive whole number of months.`,
    };
  }
  if (p.value > MAX_MONTHS) {
    return { value: null, error: `${label} is too large.` };
  }
  return { value: p.value };
}

function parseNonNegMonths(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNumber(raw);
  if (p.blank) return { value: null, error: `Please enter ${label}.` };
  if (p.invalid || p.value == null) {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  if (!Number.isInteger(p.value) || p.value < 0) {
    return {
      value: null,
      error: `${label} must be a whole number of months (≥ 0).`,
    };
  }
  if (p.value > MAX_MONTHS) {
    return { value: null, error: `${label} is too large.` };
  }
  return { value: p.value };
}

export function evaluateExpertVsFresher(input: ExpertVsFresherInput): {
  errors: ExpertVsFresherFieldErrors;
  result: ExpertVsFresherResult | null;
} {
  const errors: ExpertVsFresherFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    return {
      errors: { form: 'Please select a valid currency.' },
      result: null,
    };
  }

  const expertWages = parseMoney(input.expertWages, 'expert wages', false);
  if (expertWages.error) errors.expertWages = expertWages.error;

  const expertHiring = parseMoney(input.expertHiring, 'expert hiring cost', true);
  if (expertHiring.error) errors.expertHiring = expertHiring.error;

  const expertTenure = parsePositiveMonths(
    input.expertTenure,
    'expert tenure'
  );
  if (expertTenure.error) errors.expertTenure = expertTenure.error;

  const fresherWages = parseMoney(input.fresherWages, 'fresher wages', false);
  if (fresherWages.error) errors.fresherWages = fresherWages.error;

  const fresherHiring = parseMoney(
    input.fresherHiring,
    'fresher hiring cost',
    true
  );
  if (fresherHiring.error) errors.fresherHiring = fresherHiring.error;

  const fresherTraining = parseMoney(
    input.fresherTraining,
    'training cost',
    true
  );
  if (fresherTraining.error) errors.fresherTraining = fresherTraining.error;

  const fresherTrainingMonths = parseNonNegMonths(
    input.fresherTrainingMonths,
    'training period'
  );
  if (fresherTrainingMonths.error) {
    errors.fresherTrainingMonths = fresherTrainingMonths.error;
  }

  const fresherTenure = parsePositiveMonths(
    input.fresherTenure,
    'fresher tenure'
  );
  if (fresherTenure.error) errors.fresherTenure = fresherTenure.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateHiringComparison({
        currency: input.currency,
        expertWages: expertWages.value!,
        expertHiring: expertHiring.value!,
        expertTenure: expertTenure.value!,
        fresherWages: fresherWages.value!,
        fresherHiring: fresherHiring.value!,
        fresherTraining: fresherTraining.value!,
        fresherTrainingMonths: fresherTrainingMonths.value!,
        fresherTenure: fresherTenure.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate hiring costs.' },
      result: null,
    };
  }
}

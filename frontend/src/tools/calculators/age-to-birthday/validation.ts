import {
  calculateAgeToBirthday,
  isValidDate,
  parseTimeHm,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AgeToBirthdayFieldErrors,
  type AgeToBirthdayInput,
  type AgeToBirthdayResult,
  type CalcMode,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseNonNegInt(
  raw: string,
  emptyMsg: string,
  invalidMsg: string,
  allowEmptyAsZero: boolean,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) {
    if (allowEmptyAsZero) return { ok: true, value: 0 };
    return { ok: false, error: emptyMsg };
  }
  if (!/^\d+$/.test(raw.trim())) {
    return { ok: false, error: invalidMsg };
  }
  const n = Number(raw.trim());
  if (!Number.isInteger(n) || n < 0 || !Number.isFinite(n)) {
    return { ok: false, error: invalidMsg };
  }
  return { ok: true, value: n };
}

export function evaluateAgeToBirthday(input: AgeToBirthdayInput): {
  errors: AgeToBirthdayFieldErrors;
  result: AgeToBirthdayResult | null;
  incomplete: boolean;
} {
  const errors: AgeToBirthdayFieldErrors = {};
  const mode: CalcMode = input.mode;

  if (!isValidDate(input.referenceDate)) {
    errors.referenceDate = 'Please enter a valid reference date.';
  }

  if (mode === 'ageToBirthday') {
    const yearsEmpty =
      !isFilled(input.years) &&
      !isFilled(input.months) &&
      !isFilled(input.days);
    if (yearsEmpty) {
      errors.form = 'Please enter a valid age.';
    }

    const yearsP = parseNonNegInt(
      input.years,
      'Please enter a valid number of years.',
      'Please enter a valid number of years.',
      false,
    );
    if (!yearsEmpty && !isFilled(input.years)) {
      errors.years = 'Please enter a valid number of years.';
    } else if (!yearsEmpty && !yearsP.ok) {
      errors.years = yearsP.error;
    } else if (yearsP.ok && yearsP.value > 500) {
      errors.years = 'Please enter a valid number of years.';
    }

    const monthsP = parseNonNegInt(
      input.months,
      'Please enter a valid number of months.',
      'Please enter a valid number of months.',
      true,
    );
    if (!monthsP.ok) errors.months = monthsP.error;

    const daysP = parseNonNegInt(
      input.days,
      'Please enter a valid number of days.',
      'Please enter a valid number of days.',
      true,
    );
    if (!daysP.ok) errors.days = daysP.error;
  } else {
    if (!isFilled(input.dateOfBirth) || !isValidDate(input.dateOfBirth)) {
      errors.dateOfBirth = 'Please enter a valid date of birth.';
    } else if (
      isValidDate(input.referenceDate) &&
      input.dateOfBirth > input.referenceDate
    ) {
      errors.dateOfBirth =
        'Date of birth cannot be later than the reference date.';
    }

    if (input.countHoursMinutes) {
      if (!parseTimeHm(input.birthTime)) {
        errors.birthTime = 'Please enter a valid birth time.';
      }
      if (!parseTimeHm(input.referenceTime)) {
        errors.referenceTime = 'Please enter a valid reference time.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: false };
  }

  try {
    const result = calculateAgeToBirthday(input);
    return { errors: {}, result, incomplete: false };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the given inputs.' },
      result: null,
      incomplete: false,
    };
  }
}

export function resetAgeToBirthdayCalculator(
  mode: CalcMode = 'birthdayToAge',
): AgeToBirthdayInput {
  return { ...createDefaultInput(), mode };
}

export function clearAgeToBirthdayCalculator(
  mode: CalcMode = 'birthdayToAge',
): AgeToBirthdayInput {
  return { ...createBlankInput(), mode };
}

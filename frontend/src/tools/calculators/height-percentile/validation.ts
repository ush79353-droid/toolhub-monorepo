import {
  WHO_LHFA_AGE_MONTHS_MAX,
  WHO_LHFA_AGE_MONTHS_MIN,
} from './datasets';
import {
  ageToMonths,
  calculateHeightPercentile,
  heightToCm,
} from './calculation';
import type {
  AgeUnit,
  HeightPercentileFieldErrors,
  HeightPercentileInput,
  HeightPercentileResult,
  HeightUnit,
} from './types';

const AGE_UNITS: readonly AgeUnit[] = ['mos', 'yrs'];
const HEIGHT_UNITS: readonly HeightUnit[] = ['cm', 'in'];

export interface HeightPercentileValidation {
  isValid: boolean;
  errors: HeightPercentileFieldErrors;
  result: HeightPercentileResult | null;
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function collectFieldErrors(
  input: HeightPercentileInput,
): HeightPercentileFieldErrors {
  const errors: HeightPercentileFieldErrors = {};

  if (!AGE_UNITS.includes(input.ageUnit)) {
    errors.age = 'Select an age unit.';
  }
  if (!HEIGHT_UNITS.includes(input.heightUnit)) {
    errors.height = 'Select a height unit.';
  }

  if (input.age.trim() !== '') {
    const age = parseNumber(input.age);
    if (age == null || age < 0) {
      errors.age = 'Enter a valid age.';
    } else {
      const months = ageToMonths(age, input.ageUnit);
      if (
        months < WHO_LHFA_AGE_MONTHS_MIN ||
        months > WHO_LHFA_AGE_MONTHS_MAX
      ) {
        errors.age = `Length/height-for-age charts cover ${WHO_LHFA_AGE_MONTHS_MIN}–${WHO_LHFA_AGE_MONTHS_MAX} months (birth to 5 years).`;
      }
    }
  }

  if (input.height.trim() !== '') {
    const h = parseNumber(input.height);
    if (h == null || !(h > 0)) {
      errors.height = 'Enter a valid height or length.';
    } else {
      const cm = heightToCm(h, input.heightUnit);
      if (!(cm > 0) || cm > 140) {
        errors.height = 'Height or length is out of a realistic child range.';
      }
    }
  }

  const any = input.age.trim() !== '' || input.height.trim() !== '';
  if (any) {
    if (input.age.trim() === '') errors.age = errors.age ?? 'Enter age.';
    if (input.height.trim() === '') {
      errors.height = errors.height ?? 'Enter height or length.';
    }
  }

  return errors;
}

export function hasFieldErrors(
  errors: HeightPercentileFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function validateHeightPercentileInput(
  input: HeightPercentileInput,
): HeightPercentileValidation {
  if (input.age.trim() === '' && input.height.trim() === '') {
    return { isValid: true, errors: {}, result: null };
  }
  const errors = collectFieldErrors(input);
  if (hasFieldErrors(errors)) {
    return { isValid: false, errors, result: null };
  }
  try {
    const age = parseNumber(input.age)!;
    const h = parseNumber(input.height)!;
    const result = calculateHeightPercentile({
      ageMonths: ageToMonths(age, input.ageUnit),
      sex: input.sex,
      heightCm: heightToCm(h, input.heightUnit),
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Unable to compute percentile with these inputs.' },
      result: null,
    };
  }
}
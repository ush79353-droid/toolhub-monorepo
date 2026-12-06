import {
  WHO_HCFA_AGE_MONTHS_MAX,
  WHO_HCFA_AGE_MONTHS_MIN,
} from './datasets';
import {
  ageToMonths,
  calculateHeadCircumferencePercentile,
  headCircToCm,
} from './calculation';
import type {
  AgeUnit,
  HeadCircumferencePercentileFieldErrors,
  HeadCircumferencePercentileInput,
  HeadCircumferencePercentileResult,
  HeadCircUnit,
} from './types';

const AGE_UNITS: readonly AgeUnit[] = ['mos', 'yrs'];
const HEAD_UNITS: readonly HeadCircUnit[] = ['cm', 'in'];

export interface HeadCircumferencePercentileValidation {
  isValid: boolean;
  errors: HeadCircumferencePercentileFieldErrors;
  result: HeadCircumferencePercentileResult | null;
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function collectFieldErrors(
  input: HeadCircumferencePercentileInput,
): HeadCircumferencePercentileFieldErrors {
  const errors: HeadCircumferencePercentileFieldErrors = {};

  if (!AGE_UNITS.includes(input.ageUnit)) {
    errors.age = 'Select an age unit.';
  }
  if (!HEAD_UNITS.includes(input.headCircUnit)) {
    errors.headCirc = 'Select a head circumference unit.';
  }

  if (input.age.trim() !== '') {
    const age = parseNumber(input.age);
    if (age == null || age < 0) {
      errors.age = 'Enter a valid age.';
    } else {
      const months = ageToMonths(age, input.ageUnit);
      if (
        months < WHO_HCFA_AGE_MONTHS_MIN ||
        months > WHO_HCFA_AGE_MONTHS_MAX
      ) {
        errors.age = `Head circumference-for-age charts cover ${WHO_HCFA_AGE_MONTHS_MIN}–${WHO_HCFA_AGE_MONTHS_MAX} months (birth to 5 years).`;
      }
    }
  }

  if (input.headCirc.trim() !== '') {
    const h = parseNumber(input.headCirc);
    if (h == null || !(h > 0)) {
      errors.headCirc = 'Enter a valid head circumference.';
    } else {
      const cm = headCircToCm(h, input.headCircUnit);
      if (!(cm > 0) || cm > 70) {
        errors.headCirc = 'Head circumference is out of a realistic child range.';
      }
    }
  }

  const any = input.age.trim() !== '' || input.headCirc.trim() !== '';
  if (any) {
    if (input.age.trim() === '') errors.age = errors.age ?? 'Enter age.';
    if (input.headCirc.trim() === '') {
      errors.headCirc = errors.headCirc ?? 'Enter head circumference.';
    }
  }

  return errors;
}

export function hasFieldErrors(
  errors: HeadCircumferencePercentileFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function validateHeadCircumferencePercentileInput(
  input: HeadCircumferencePercentileInput,
): HeadCircumferencePercentileValidation {
  if (input.age.trim() === '' && input.headCirc.trim() === '') {
    return { isValid: true, errors: {}, result: null };
  }
  const errors = collectFieldErrors(input);
  if (hasFieldErrors(errors)) {
    return { isValid: false, errors, result: null };
  }
  try {
    const age = parseNumber(input.age)!;
    const h = parseNumber(input.headCirc)!;
    const result = calculateHeadCircumferencePercentile({
      ageMonths: ageToMonths(age, input.ageUnit),
      sex: input.sex,
      headCircCm: headCircToCm(h, input.headCircUnit),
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
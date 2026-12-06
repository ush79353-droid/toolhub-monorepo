import { WHO_BABY_AGE_MONTHS_MAX, WHO_BABY_AGE_MONTHS_MIN } from './datasets';
import { calculateBabyPercentile } from './calculation';
import type {
  BabyPercentileFieldErrors,
  BabyPercentileInput,
  BabyPercentileResult,
} from './types';

export interface BabyPercentileValidation {
  isValid: boolean;
  errors: BabyPercentileFieldErrors;
  result: BabyPercentileResult | null;
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function hasAnyMeasurement(input: BabyPercentileInput): boolean {
  return (
    input.weightKg.trim() !== '' ||
    input.heightCm.trim() !== '' ||
    input.headCm.trim() !== ''
  );
}

export function collectFieldErrors(
  input: BabyPercentileInput,
): BabyPercentileFieldErrors {
  const errors: BabyPercentileFieldErrors = {};
  const any =
    input.ageMonths.trim() !== '' || hasAnyMeasurement(input);

  if (!any) return errors;

  if (input.ageMonths.trim() === '') {
    errors.ageMonths = 'Enter age in months (0–24).';
  } else {
    const age = parseNumber(input.ageMonths);
    if (age == null || age < 0) {
      errors.ageMonths = 'Enter a valid age in months.';
    } else if (
      age < WHO_BABY_AGE_MONTHS_MIN ||
      age > WHO_BABY_AGE_MONTHS_MAX
    ) {
      errors.ageMonths = `WHO infant growth standards cover ${WHO_BABY_AGE_MONTHS_MIN}–${WHO_BABY_AGE_MONTHS_MAX} completed months.`;
    }
  }

  if (!hasAnyMeasurement(input)) {
    errors.form =
      'Enter at least one measurement: weight, length/height, or head circumference.';
  }

  if (input.weightKg.trim() !== '') {
    const w = parseNumber(input.weightKg);
    if (w == null || !(w > 0) || w > 30) {
      errors.weightKg = 'Enter a realistic weight in kg (0–30).';
    }
  }

  if (input.heightCm.trim() !== '') {
    const h = parseNumber(input.heightCm);
    if (h == null || !(h > 0) || h > 120) {
      errors.heightCm = 'Enter a realistic length/height in cm.';
    }
  }

  if (input.headCm.trim() !== '') {
    const hc = parseNumber(input.headCm);
    if (hc == null || !(hc > 0) || hc > 60) {
      errors.headCm = 'Enter a realistic head circumference in cm.';
    }
  }

  return errors;
}

export function hasFieldErrors(errors: BabyPercentileFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function validateBabyPercentileInput(
  input: BabyPercentileInput,
): BabyPercentileValidation {
  if (input.ageMonths.trim() === '' && !hasAnyMeasurement(input)) {
    return { isValid: true, errors: {}, result: null };
  }

  const errors = collectFieldErrors(input);
  if (hasFieldErrors(errors)) {
    return { isValid: false, errors, result: null };
  }

  try {
    const ageMonths = parseNumber(input.ageMonths)!;
    const weightRaw = parseNumber(input.weightKg);
    const heightRaw = parseNumber(input.heightCm);
    const headRaw = parseNumber(input.headCm);

    const { indicators } = calculateBabyPercentile({
      ageMonths,
      sex: input.sex,
      weightKg: weightRaw ?? undefined,
      heightCm: heightRaw ?? undefined,
      headCm: headRaw ?? undefined,
    });

    const result: BabyPercentileResult = {
      ageMonths,
      sex: input.sex,
      indicators,
      sourceLabel:
        "This tool is based on WHO's child growth standards.",
      disclaimer:
        'Educational WHO growth percentiles for infants 0–24 months. Not a diagnosis — discuss with a qualified clinician.',
    };
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Unable to compute percentiles with these inputs.' },
      result: null,
    };
  }
}
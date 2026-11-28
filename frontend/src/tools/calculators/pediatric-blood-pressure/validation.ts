import {
  AAP_AGE_MONTHS_MAX,
  AAP_AGE_MONTHS_MIN,
  ageToMonths,
  calculatePediatricBloodPressure,
  inchesToCm,
} from './calculation';
import type {
  PediatricBloodPressureFieldErrors,
  PediatricBloodPressureInput,
  PediatricBloodPressureResult,
} from './types';

export interface PediatricBloodPressureValidation {
  errors: PediatricBloodPressureFieldErrors;
  result: PediatricBloodPressureResult | null;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return NaN;
  return n;
}

export function validatePediatricBloodPressureInput(
  input: PediatricBloodPressureInput,
): PediatricBloodPressureValidation {
  const errors: PediatricBloodPressureFieldErrors = {};
  const age = parsePositive(input.ageRaw);
  const height = parsePositive(input.heightRaw);
  const sbp = parsePositive(input.systolicRaw);
  const dbp = parsePositive(input.diastolicRaw);

  const blank =
    input.ageRaw.trim() === '' &&
    input.sex === '' &&
    input.heightRaw.trim() === '' &&
    input.systolicRaw.trim() === '' &&
    input.diastolicRaw.trim() === '';
  if (blank) return { errors: {}, result: null };

  if (age === null) errors.ageRaw = 'Enter age.';
  else if (Number.isNaN(age)) errors.ageRaw = 'Age must be a positive number.';

  if (input.sex === '') errors.sex = 'Select sex.';

  if (height === null) errors.heightRaw = 'Enter height.';
  else if (Number.isNaN(height))
    errors.heightRaw = 'Height must be a positive number.';

  if (sbp === null) errors.systolicRaw = 'Enter systolic BP.';
  else if (Number.isNaN(sbp))
    errors.systolicRaw = 'Systolic BP must be a positive number.';

  if (dbp === null) errors.diastolicRaw = 'Enter diastolic BP.';
  else if (Number.isNaN(dbp))
    errors.diastolicRaw = 'Diastolic BP must be a positive number.';

  if (
    sbp !== null &&
    !Number.isNaN(sbp) &&
    dbp !== null &&
    !Number.isNaN(dbp) &&
    sbp <= dbp
  ) {
    errors.systolicRaw = 'Systolic must be greater than diastolic.';
    errors.diastolicRaw = 'Diastolic must be less than systolic.';
  }

  if (Object.keys(errors).length > 0 || input.sex === '') {
    return { errors, result: null };
  }

  const ageMonths = ageToMonths(age!, input.ageUnit);
  if (ageMonths < AAP_AGE_MONTHS_MIN) {
    return {
      errors: {
        ageRaw:
          'AAP 2017 tables start at 12 months. Infants under 1 year are out of range for this reference.',
      },
      result: null,
    };
  }
  if (ageMonths > AAP_AGE_MONTHS_MAX) {
    return {
      errors: {
        ageRaw: 'AAP 2017 pediatric tables cover ages through 17 years.',
      },
      result: null,
    };
  }

  const heightCm =
    input.heightUnit === 'in' ? inchesToCm(height!) : height!;
  if (heightCm < 50 || heightCm > 220) {
    return {
      errors: { heightRaw: 'Height is outside a plausible pediatric range.' },
      result: null,
    };
  }
  if (sbp! < 40 || sbp! > 250 || dbp! < 20 || dbp! > 150) {
    return {
      errors: {
        systolicRaw:
          sbp! < 40 || sbp! > 250 ? 'Systolic BP looks out of range.' : undefined,
        diastolicRaw:
          dbp! < 20 || dbp! > 150
            ? 'Diastolic BP looks out of range.'
            : undefined,
      },
      result: null,
    };
  }

  return {
    errors: {},
    result: calculatePediatricBloodPressure({
      ageMonths,
      sex: input.sex,
      heightCm,
      systolic: sbp!,
      diastolic: dbp!,
    }),
  };
}

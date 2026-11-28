import { calculateIchScore } from './calculation';
import type {
  IchScoreFieldErrors,
  IchScoreInput,
  IchScoreResult,
} from './types';

export interface IchScoreValidation {
  errors: IchScoreFieldErrors;
  result: IchScoreResult | null;
}

export function validateIchScoreInput(
  input: IchScoreInput,
): IchScoreValidation {
  const errors: IchScoreFieldErrors = {};
  const ageBlank = input.ageRaw.trim() === '';
  const gcsBlank = input.gcsRaw.trim() === '';
  const volBlank = input.volumeMlRaw.trim() === '';

  if (ageBlank && gcsBlank && volBlank) {
    return { errors: {}, result: null };
  }

  let age = 0;
  let gcs = 0;
  let volumeMl = 0;

  if (ageBlank) errors.ageRaw = 'Enter age in years.';
  else {
    const n = Number(input.ageRaw);
    if (!Number.isFinite(n) || n < 0 || n > 120) {
      errors.ageRaw = 'Enter age 0–120 years.';
    } else age = n;
  }

  if (gcsBlank) errors.gcsRaw = 'Enter GCS (3–15).';
  else {
    const n = Number(input.gcsRaw);
    if (!Number.isFinite(n) || n < 3 || n > 15 || !Number.isInteger(n)) {
      errors.gcsRaw = 'Enter a whole GCS from 3 to 15.';
    } else gcs = n;
  }

  if (volBlank) errors.volumeMlRaw = 'Enter ICH volume in mL.';
  else {
    const n = Number(input.volumeMlRaw);
    if (!Number.isFinite(n) || n < 0) {
      errors.volumeMlRaw = 'Enter a non-negative volume.';
    } else volumeMl = n;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateIchScore(input, { age, gcs, volumeMl }),
  };
}

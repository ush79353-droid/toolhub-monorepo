import { calculateSmokingRecovery } from './calculation';
import type {
  SmokingRecoveryFieldErrors,
  SmokingRecoveryInput,
  SmokingRecoveryResult,
} from './types';

export type SmokingRecoveryValidation = {
  errors: SmokingRecoveryFieldErrors;
  result: SmokingRecoveryResult | null;
};

function blank(raw: string): boolean {
  return raw.trim() === '';
}

export function validateSmokingRecoveryInput(
  input: SmokingRecoveryInput,
): SmokingRecoveryValidation {
  const errors: SmokingRecoveryFieldErrors = {};

  if (blank(input.ageRaw)) {
    errors.ageRaw = 'Enter age.';
  } else {
    const age = Number(input.ageRaw);
    if (!Number.isFinite(age) || age < 10 || age > 120) {
      errors.ageRaw = 'Enter age between 10 and 120 years.';
    }
  }

  if (blank(input.cigarettesPerDayRaw)) {
    errors.cigarettesPerDayRaw = 'Enter cigarettes per day.';
  } else {
    const cigs = Number(input.cigarettesPerDayRaw);
    if (!Number.isFinite(cigs) || cigs < 0 || cigs > 200) {
      errors.cigarettesPerDayRaw = 'Enter a valid cigarettes/day value.';
    }
  }

  if (blank(input.yearsSmokedRaw)) {
    errors.yearsSmokedRaw = 'Enter years smoked.';
  } else {
    const y = Number(input.yearsSmokedRaw);
    if (!Number.isFinite(y) || y < 0 || y > 100) {
      errors.yearsSmokedRaw = 'Enter a valid years smoked value.';
    }
  }

  if (blank(input.quitDateIso)) {
    errors.quitDateIso = 'Enter a quit date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.quitDateIso.trim())) {
    errors.quitDateIso = 'Enter a valid quit date.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateSmokingRecovery(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate recovery timeline.' },
      result: null,
    };
  }

  return { errors, result };
}

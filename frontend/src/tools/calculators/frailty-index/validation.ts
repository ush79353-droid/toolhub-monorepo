import {
  calculateFrailtyIndex,
  mergeInputCounts,
  syncQuestionnaireToCounts,
} from './calculation';
import type {
  FrailtyFieldErrors,
  FrailtyIndexInput,
  FrailtyIndexResult,
} from './types';
import { FRAILTY_DEFICIT_ITEMS } from './types';

export interface FrailtyValidation {
  isValid: boolean;
  errors: FrailtyFieldErrors;
  result: FrailtyIndexResult | null;
  /** Normalized input (questionnaire counts synced when applicable). */
  input: FrailtyIndexInput;
}

function validateManualFields(input: FrailtyIndexInput): FrailtyFieldErrors {
  const errors: FrailtyFieldErrors = {};
  const presentRaw = input.deficitsPresent.trim();
  const measuredRaw = input.deficitsMeasured.trim();

  if (presentRaw === '' && measuredRaw === '') {
    return errors;
  }

  if (presentRaw !== '' && !/^\d+$/.test(presentRaw)) {
    errors.deficitsPresent = 'Enter a whole number (0 or greater).';
  }
  if (measuredRaw !== '' && !/^\d+$/.test(measuredRaw)) {
    errors.deficitsMeasured = 'Enter a whole number greater than zero.';
  }
  if (errors.deficitsPresent || errors.deficitsMeasured) return errors;

  const present =
    presentRaw === '' ? null : Number.parseInt(presentRaw, 10);
  const measured =
    measuredRaw === '' ? null : Number.parseInt(measuredRaw, 10);

  if (presentRaw === '' || measuredRaw === '') {
    errors.form =
      'Enter both health deficits present and health deficits measured.';
    return errors;
  }

  if (measured! <= 0) {
    errors.deficitsMeasured = 'Measured deficits must be greater than zero.';
  }
  if (present! < 0) {
    errors.deficitsPresent = 'Present deficits cannot be negative.';
  }
  if (present! > measured!) {
    errors.deficitsPresent =
      'Present deficits cannot exceed measured deficits.';
  }
  return errors;
}

export function validateFrailtyIndexInput(
  raw: FrailtyIndexInput,
): FrailtyValidation {
  const input = syncQuestionnaireToCounts(raw);

  if (input.showSampleQuestionnaire) {
    const anyAnswered = FRAILTY_DEFICIT_ITEMS.some(
      (item) => input.questionnaire[item.key] !== '',
    );
    if (!anyAnswered && input.deficitsPresent === '') {
      return { isValid: false, errors: {}, result: null, input };
    }
    const { present, measured } = mergeInputCounts(input);
    if (measured === null || present === null || Number.isNaN(present)) {
      return { isValid: false, errors: {}, result: null, input };
    }
    const result = calculateFrailtyIndex(present, measured);
    if (!result) {
      return {
        isValid: false,
        errors: { form: 'Could not compute frailty index.' },
        result: null,
        input,
      };
    }
    return { isValid: true, errors: {}, result, input };
  }

  const fieldErrors = validateManualFields(input);
  if (
    fieldErrors.deficitsPresent ||
    fieldErrors.deficitsMeasured ||
    fieldErrors.form
  ) {
    return {
      isValid: false,
      errors: fieldErrors,
      result: null,
      input,
    };
  }

  const { present, measured } = mergeInputCounts(input);
  if (present === null || measured === null) {
    return { isValid: false, errors: {}, result: null, input };
  }

  const result = calculateFrailtyIndex(present, measured);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute frailty index.' },
      result: null,
      input,
    };
  }

  return { isValid: true, errors: {}, result, input };
}
import { calculateGuineaPigPregnancy } from './calculation';
import type {
  GuineaPigPregnancyFieldErrors,
  GuineaPigPregnancyInput,
  GuineaPigPregnancyResult,
} from './types';

export interface GuineaPigPregnancyValidation {
  isValid: boolean;
  errors: GuineaPigPregnancyFieldErrors;
  result: GuineaPigPregnancyResult | null;
  syncedInput: GuineaPigPregnancyInput | null;
}

export function validateGuineaPigPregnancyInput(
  input: GuineaPigPregnancyInput,
): GuineaPigPregnancyValidation {
  const primary =
    input.lastEdited === 'dueDate'
      ? input.dueDate.trim()
      : input.breedingDate.trim();
  if (!primary) {
    return { isValid: false, errors: {}, result: null, syncedInput: null };
  }

  try {
    const result = calculateGuineaPigPregnancy({
      breedingDate: input.breedingDate,
      dueDate: input.dueDate,
      lastEdited: input.lastEdited,
    });
    return {
      isValid: true,
      errors: {},
      result,
      syncedInput: {
        breedingDate: result.breedingDateIso,
        dueDate: result.dueDateIso,
        lastEdited: input.lastEdited,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not calculate.';
    const field =
      input.lastEdited === 'dueDate' ? 'dueDate' : 'breedingDate';
    return {
      isValid: false,
      errors: { [field]: message },
      result: null,
      syncedInput: null,
    };
  }
}

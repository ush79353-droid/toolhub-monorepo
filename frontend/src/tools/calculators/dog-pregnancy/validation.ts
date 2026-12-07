import { calculateDogPregnancy } from './calculation';
import type {
  DogPregnancyFieldErrors,
  DogPregnancyInput,
  DogPregnancyResult,
} from './types';

export interface DogPregnancyValidation {
  isValid: boolean;
  errors: DogPregnancyFieldErrors;
  result: DogPregnancyResult | null;
  syncedInput: DogPregnancyInput | null;
}

export function validateDogPregnancyInput(
  input: DogPregnancyInput,
): DogPregnancyValidation {
  const primary =
    input.lastEdited === 'dueDate' ? input.dueDate.trim() : input.matingDate.trim();
  if (!primary) {
    return { isValid: false, errors: {}, result: null, syncedInput: null };
  }

  try {
    const result = calculateDogPregnancy({
      matingDate: input.matingDate,
      dueDate: input.dueDate,
      lastEdited: input.lastEdited,
    });
    return {
      isValid: true,
      errors: {},
      result,
      syncedInput: {
        matingDate: result.matingDateIso,
        dueDate: result.dueDateIso,
        lastEdited: input.lastEdited,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not calculate.';
    const field = input.lastEdited === 'dueDate' ? 'dueDate' : 'matingDate';
    return {
      isValid: false,
      errors: { [field]: message },
      result: null,
      syncedInput: null,
    };
  }
}

import { calculateDogLifeExpectancy } from './calculation';
import type {
  DogLifeExpectancyFieldErrors,
  DogLifeExpectancyInput,
  DogLifeExpectancyResult,
} from './types';

export interface DogLifeExpectancyValidation {
  isValid: boolean;
  errors: DogLifeExpectancyFieldErrors;
  result: DogLifeExpectancyResult | null;
}

export function validateDogLifeExpectancyInput(
  input: DogLifeExpectancyInput,
): DogLifeExpectancyValidation {
  if (!input.breedId.trim()) {
    return {
      isValid: false,
      errors: { breedId: 'Select a breed.' },
      result: null,
    };
  }

  try {
    const result = calculateDogLifeExpectancy({ breedId: input.breedId });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        breedId: err instanceof Error ? err.message : 'Could not look up breed.',
      },
      result: null,
    };
  }
}

import { DOG_QOL_DOMAINS } from './domains';
import { calculateDogQualityOfLife } from './calculation';
import type {
  DogQualityOfLifeFieldErrors,
  DogQualityOfLifeInput,
  DogQualityOfLifeResult,
} from './types';

export interface DogQualityOfLifeValidation {
  isValid: boolean;
  errors: DogQualityOfLifeFieldErrors;
  result: DogQualityOfLifeResult | null;
}

export function validateDogQualityOfLifeInput(
  input: DogQualityOfLifeInput,
): DogQualityOfLifeValidation {
  const incomplete = DOG_QOL_DOMAINS.some((d) => input[d.id] === null);
  if (incomplete) {
    return { isValid: false, errors: {}, result: null };
  }

  try {
    const result = calculateDogQualityOfLife(input);
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

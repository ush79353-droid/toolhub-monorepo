import { calculateHorseGestation } from './calculation';
import type {
  HorseGestationFieldErrors,
  HorseGestationInput,
  HorseGestationResult,
} from './types';

export interface HorseGestationValidation {
  isValid: boolean;
  errors: HorseGestationFieldErrors;
  result: HorseGestationResult | null;
  syncedInput: HorseGestationInput | null;
}

export function validateHorseGestationInput(
  input: HorseGestationInput,
): HorseGestationValidation {
  const primary =
    input.lastEdited === 'foalingDate'
      ? input.foalingDate.trim()
      : input.matingDate.trim();
  if (!primary) {
    return { isValid: false, errors: {}, result: null, syncedInput: null };
  }

  try {
    const result = calculateHorseGestation({
      matingDate: input.matingDate,
      foalingDate: input.foalingDate,
      lastEdited: input.lastEdited,
    });
    return {
      isValid: true,
      errors: {},
      result,
      syncedInput: {
        matingDate: result.matingDateIso,
        foalingDate: result.foalingDateIso,
        lastEdited: input.lastEdited,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not calculate.';
    const field =
      input.lastEdited === 'foalingDate' ? 'foalingDate' : 'matingDate';
    return {
      isValid: false,
      errors: { [field]: message },
      result: null,
      syncedInput: null,
    };
  }
}

import {
  LEVEL_MAX_DBA,
  LEVEL_MIN_DBA,
  calculateNoisePollution,
} from './calculation';
import type {
  NoisePollutionFieldErrors,
  NoisePollutionInput,
  NoisePollutionResult,
} from './types';

export interface NoisePollutionValidation {
  isValid: boolean;
  errors: NoisePollutionFieldErrors;
  result: NoisePollutionResult | null;
}

export function validateNoisePollutionInput(
  input: NoisePollutionInput,
): NoisePollutionValidation {
  const raw = input.levelDba.trim();
  if (!raw) {
    return { isValid: false, errors: {}, result: null };
  }

  const level = Number(raw);
  if (!Number.isFinite(level)) {
    return {
      isValid: false,
      errors: { levelDba: 'Enter a numeric A-weighted level in dBA.' },
      result: null,
    };
  }

  if (level < LEVEL_MIN_DBA || level > LEVEL_MAX_DBA) {
    return {
      isValid: false,
      errors: {
        levelDba: `Enter a level between ${LEVEL_MIN_DBA} and ${LEVEL_MAX_DBA} dBA.`,
      },
      result: null,
    };
  }

  const result = calculateNoisePollution(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute allowable exposure time.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

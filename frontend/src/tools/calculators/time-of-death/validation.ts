import { calculateTimeOfDeath } from './calculation';
import type {
  TimeOfDeathFieldErrors,
  TimeOfDeathInput,
  TimeOfDeathResult,
} from './types';

export function validateTimeOfDeathInput(input: TimeOfDeathInput): {
  errors: TimeOfDeathFieldErrors;
  result: TimeOfDeathResult | null;
} {
  const errors: TimeOfDeathFieldErrors = {};
  const ambientBlank = input.ambientTemperature.trim() === '';
  const bodyBlank = input.bodyTemperature.trim() === '';
  const elapsedBlank = input.elapsedTime.trim() === '';

  const primaryBlank =
    input.mode === 'timeSinceDeath' ? bodyBlank : elapsedBlank;
  if (ambientBlank && primaryBlank) {
    return { errors: {}, result: null };
  }

  const ambient = Number(input.ambientTemperature.trim().replace(/,/g, ''));
  if (ambientBlank) {
    errors.ambientTemperature = 'Enter ambient temperature.';
  } else if (!Number.isFinite(ambient)) {
    errors.ambientTemperature = 'Enter a valid number.';
  }

  if (input.mode === 'timeSinceDeath') {
    const body = Number(input.bodyTemperature.trim().replace(/,/g, ''));
    if (bodyBlank) {
      errors.bodyTemperature = 'Enter body temperature.';
    } else if (!Number.isFinite(body)) {
      errors.bodyTemperature = 'Enter a valid number.';
    }
  } else {
    const elapsed = Number(input.elapsedTime.trim().replace(/,/g, ''));
    if (elapsedBlank) {
      errors.elapsedTime = 'Enter elapsed time.';
    } else if (!Number.isFinite(elapsed) || elapsed < 0) {
      errors.elapsedTime = 'Enter a non-negative number.';
    }
  }

  const result =
    Object.keys(errors).length === 0 ? calculateTimeOfDeath(input) : null;
  if (Object.keys(errors).length === 0 && result === null) {
    errors.form =
      input.mode === 'timeSinceDeath'
        ? 'Body temperature must be at or below normal core temperature for this model.'
        : 'Could not estimate temperature with these inputs.';
  }

  return { errors, result };
}
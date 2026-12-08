import { calculateOlympicGamesSustainability } from './calculation';
import { findOlympicGames } from './presets';
import type {
  OlympicGamesSustainabilityFieldErrors,
  OlympicGamesSustainabilityInput,
  OlympicGamesSustainabilityResult,
} from './types';

export function validateOlympicGamesSustainabilityInput(
  input: OlympicGamesSustainabilityInput,
): {
  errors: OlympicGamesSustainabilityFieldErrors;
  result: OlympicGamesSustainabilityResult | null;
} {
  const errors: OlympicGamesSustainabilityFieldErrors = {};

  if (!input.gamesId) {
    errors.gamesId = 'Select an Olympic Games year.';
    return { errors, result: null };
  }

  if (!findOlympicGames(input.gamesId)) {
    errors.gamesId = 'Unknown Olympic Games selection.';
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateOlympicGamesSustainability(input),
  };
}

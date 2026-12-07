import { calculateProgression, generateProgression } from './calculation';
import { getProgression } from './progressions';
import type {
  ChordProgressionFieldErrors,
  ChordProgressionInput,
  ChordProgressionResult,
} from './types';

export function evaluateChordProgression(input: ChordProgressionInput): {
  errors: ChordProgressionFieldErrors;
  result: ChordProgressionResult | null;
} {
  const errors: ChordProgressionFieldErrors = {};

  if (input.inputMode === 'preset') {
    if (!getProgression(input.presetId)) {
      errors.form = 'Select a valid progression.';
      return { errors, result: null };
    }
  } else {
    const check = generateProgression(
      input.key,
      input.scaleMode,
      input.customNumerals
    );
    if (check.error) {
      errors.custom = check.error;
      return { errors, result: null };
    }
  }

  const result = calculateProgression(input);
  if (result.chords.length === 0) {
    errors.form = result.progressionName || 'Could not generate progression.';
    return { errors, result: null };
  }

  return { errors, result };
}

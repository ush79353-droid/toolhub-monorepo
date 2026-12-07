import { calculateInversion } from './calculation';
import { INVERSION_CHORD_TYPES } from './types';
import { ROOT_NOTES } from '../chord/types';
import type {
  ChordInversionFieldErrors,
  ChordInversionInput,
  ChordInversionResult,
} from './types';

export function evaluateChordInversion(input: ChordInversionInput): {
  errors: ChordInversionFieldErrors;
  result: ChordInversionResult | null;
} {
  const errors: ChordInversionFieldErrors = {};

  if (!ROOT_NOTES.some((r) => r.id === input.root)) {
    errors.form = 'Select a valid root note.';
  }
  if (!INVERSION_CHORD_TYPES.some((c) => c.id === input.chordType)) {
    errors.form = 'Select a valid chord type.';
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateInversion(input);
  if (result.invertedNotes.length === 0) {
    errors.form = 'Could not build a voicing for this chord.';
    return { errors, result: null };
  }
  return { errors, result };
}

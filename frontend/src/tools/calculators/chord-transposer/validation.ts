import { INTERVAL_OPTIONS, TRANSPOSER_CHORD_TYPES } from './types';
import { ROOT_NOTES } from '../chord/types';
import { calculateTranspose } from './calculation';
import type {
  ChordTransposerFieldErrors,
  ChordTransposerInput,
  ChordTransposerResult,
} from './types';

export function evaluateChordTransposer(input: ChordTransposerInput): {
  errors: ChordTransposerFieldErrors;
  result: ChordTransposerResult | null;
} {
  const errors: ChordTransposerFieldErrors = {};

  if (!ROOT_NOTES.some((r) => r.id === input.root)) {
    errors.form = 'Select a valid root note.';
  }
  if (!TRANSPOSER_CHORD_TYPES.some((c) => c.id === input.chordType)) {
    errors.form = 'Select a valid chord form.';
  }
  if (input.method === 'interval') {
    const ok =
      INTERVAL_OPTIONS.some((o) => o.semitones === input.intervalSemitones) ||
      (Number.isFinite(input.intervalSemitones) &&
        input.intervalSemitones >= 0 &&
        input.intervalSemitones <= 24);
    if (!ok) {
      errors.form = 'Select a valid transposition interval.';
    }
  } else if (!ROOT_NOTES.some((r) => r.id === input.destinationRoot)) {
    errors.form = 'Select a valid destination key.';
  }
  if (input.direction !== 'up' && input.direction !== 'down') {
    errors.form = 'Choose transpose up or down.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateTranspose(input);
  return { errors, result };
}

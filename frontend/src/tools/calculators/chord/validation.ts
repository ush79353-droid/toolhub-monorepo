import { calculateChord } from './calculation';
import { CHORD_TYPE_BY_ID } from './chord-types';
import { ROOT_NOTES, type ChordFieldErrors, type ChordInput, type ChordResult } from './types';

export function evaluateChord(input: ChordInput): {
  errors: ChordFieldErrors;
  result: ChordResult | null;
} {
  const errors: ChordFieldErrors = {};

  if (!ROOT_NOTES.some((r) => r.id === input.root)) {
    errors.form = 'Select a valid root note.';
  }
  if (!CHORD_TYPE_BY_ID.has(input.chordType)) {
    errors.form = 'Select a valid chord type.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateChord(input);
  if (
    result.notes.length === 0 ||
    result.notes.some((n) => !n || n.includes('undefined'))
  ) {
    errors.form = 'Chord spelling produced an invalid note.';
    return { errors, result: null };
  }

  return { errors, result };
}

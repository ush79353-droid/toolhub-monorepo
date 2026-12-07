import { calculateFromInput } from './calculation';
import {
  NOTES,
  OCTAVES,
  type MusicIntervalFieldErrors,
  type MusicIntervalInput,
  type MusicIntervalResult,
  type NoteId,
} from './types';

const NOTE_IDS = new Set(NOTES.map((n) => n.id));
const OCTAVE_SET = new Set(OCTAVES.map(String));

function parseOctave(raw: string): number | null {
  if (!OCTAVE_SET.has(raw.trim())) return null;
  return Number.parseInt(raw.trim(), 10);
}

export function validateMusicIntervalInput(
  input: MusicIntervalInput,
): MusicIntervalFieldErrors {
  const errors: MusicIntervalFieldErrors = {};

  if (input.calcMode === 'from-distance') {
    const t = input.semitoneDistance.trim();
    if (!/^\d+$/.test(t)) {
      errors.semitoneDistance = 'Enter a whole number of semitones (0–48).';
    } else {
      const n = Number.parseInt(t, 10);
      if (n < 0 || n > 48) {
        errors.semitoneDistance = 'Semitone distance must be between 0 and 48.';
      }
    }
    if (!NOTE_IDS.has(input.firstNote as NoteId)) {
      errors.firstNote = 'Select a starting note.';
    }
    if (parseOctave(input.firstOctave) == null) {
      errors.firstOctave = 'Select an octave from 1 to 7.';
    }
    return errors;
  }

  if (!NOTE_IDS.has(input.firstNote as NoteId)) {
    errors.firstNote = 'Select a first note.';
  }
  if (!NOTE_IDS.has(input.secondNote as NoteId)) {
    errors.secondNote = 'Select a second note.';
  }
  if (parseOctave(input.firstOctave) == null) {
    errors.firstOctave = 'Select an octave from 1 to 7.';
  }
  if (parseOctave(input.secondOctave) == null) {
    errors.secondOctave = 'Select an octave from 1 to 7.';
  }

  return errors;
}

export function hasMusicIntervalErrors(
  errors: MusicIntervalFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateMusicInterval(input: MusicIntervalInput): {
  errors: MusicIntervalFieldErrors;
  result: MusicIntervalResult | null;
} {
  const errors = validateMusicIntervalInput(input);
  if (hasMusicIntervalErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateFromInput(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

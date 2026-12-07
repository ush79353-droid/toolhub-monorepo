import { calculateMusicTransposition } from './calculation';
import {
  NOTES,
  NOTE_COUNTS,
  type MusicTranspositionFieldErrors,
  type MusicTranspositionInput,
  type MusicTranspositionResult,
  type NoteId,
} from './types';

const NOTE_IDS = new Set(NOTES.map((n) => n.id));
const COUNTS = new Set(NOTE_COUNTS);

export function validateMusicTranspositionInput(
  input: MusicTranspositionInput,
): MusicTranspositionFieldErrors {
  const errors: MusicTranspositionFieldErrors = {};

  if (!COUNTS.has(input.noteCount as (typeof NOTE_COUNTS)[number])) {
    errors.form = 'Select a valid number of notes.';
  }

  if (input.method === 'key') {
    if (!NOTE_IDS.has(input.originalKey)) {
      errors.originalKey = 'Select an original key.';
    }
    if (!NOTE_IDS.has(input.targetKey)) {
      errors.targetKey = 'Select a target key.';
    }
  }

  for (let i = 0; i < input.noteCount; i++) {
    const id = input.notes[i];
    if (!id || !NOTE_IDS.has(id as NoteId)) {
      errors.notes = `Select a valid note for note #${i + 1}.`;
      break;
    }
    const oct = (input.octaves[i] ?? '').trim();
    if (oct && !/^[0-9]$/.test(oct)) {
      errors.notes = `Octave for note #${i + 1} must be blank or 0–9.`;
      break;
    }
  }

  return errors;
}

export function hasMusicTranspositionErrors(
  errors: MusicTranspositionFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateMusicTransposition(input: MusicTranspositionInput): {
  errors: MusicTranspositionFieldErrors;
  result: MusicTranspositionResult | null;
} {
  const errors = validateMusicTranspositionInput(input);
  if (hasMusicTranspositionErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateMusicTransposition(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

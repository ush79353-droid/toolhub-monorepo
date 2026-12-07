import { calculateVocalRange, midiFromNote } from './calculation';
import {
  NOTES,
  OCTAVES,
  type NoteId,
  type VocalRangeFieldErrors,
  type VocalRangeInput,
  type VocalRangeResult,
} from './types';
import { DEFAULT_VOICE_TYPES, type VoiceTypeId } from './voice-types';

const NOTE_IDS = new Set(NOTES.map((n) => n.id));
const OCTAVE_SET = new Set<number>(OCTAVES);

export function validateVocalRangeInput(
  input: VocalRangeInput,
): VocalRangeFieldErrors {
  const errors: VocalRangeFieldErrors = {};

  if (!NOTE_IDS.has(input.lowNote)) {
    errors.low = 'Select a valid lowest note.';
  }
  if (!OCTAVE_SET.has(input.lowOctave)) {
    errors.low = 'Select a valid lowest octave (2–6).';
  }
  if (!NOTE_IDS.has(input.highNote)) {
    errors.high = 'Select a valid highest note.';
  }
  if (!OCTAVE_SET.has(input.highOctave)) {
    errors.high = 'Select a valid highest octave (2–6).';
  }

  if (!errors.low && !errors.high) {
    const low = midiFromNote(input.lowNote, input.lowOctave);
    const high = midiFromNote(input.highNote, input.highOctave);
    if (high < low) {
      errors.form = 'Highest note must be at or above the lowest note.';
    }
  }

  if (input.adjustVoiceGroups) {
    for (const v of DEFAULT_VOICE_TYPES) {
      const o = input.overrides[v.id as VoiceTypeId];
      if (!o) continue;
      if (!(o.lowMidi <= o.highMidi)) {
        errors.form = `Adjusted ${v.name} range is reversed.`;
        break;
      }
    }
  }

  return errors;
}

export function hasVocalRangeErrors(errors: VocalRangeFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateVocalRange(input: VocalRangeInput): {
  errors: VocalRangeFieldErrors;
  result: VocalRangeResult | null;
} {
  const errors = validateVocalRangeInput(input);
  if (hasVocalRangeErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateVocalRange(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

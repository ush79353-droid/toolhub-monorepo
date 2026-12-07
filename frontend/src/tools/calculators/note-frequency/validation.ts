import { calculateNoteFrequency } from './calculation';
import {
  NOTES,
  OCTAVES,
  PRECISION_OPTIONS,
  WAVELENGTH_UNITS,
  type NoteFrequencyFieldErrors,
  type NoteFrequencyInput,
  type NoteFrequencyResult,
  type NoteId,
  type OctaveOption,
  type PrecisionOption,
  type WavelengthUnit,
} from './types';

const NOTE_IDS = new Set(NOTES.map((n) => n.id));
const OCTAVE_SET = new Set<number>(OCTAVES);
const PRECISION_SET = new Set<number>(PRECISION_OPTIONS);
const UNIT_IDS = new Set(WAVELENGTH_UNITS.map((u) => u.id));

export function validateNoteFrequencyInput(
  input: NoteFrequencyInput,
): NoteFrequencyFieldErrors {
  const errors: NoteFrequencyFieldErrors = {};

  if (!input.note || !NOTE_IDS.has(input.note as NoteId)) {
    errors.note = 'Select a valid musical note.';
  }
  if (!OCTAVE_SET.has(input.octave)) {
    errors.octave = 'Select an octave from 0 to 8.';
  }
  if (!PRECISION_SET.has(input.precision)) {
    errors.precision = 'Select 0–6 decimal places.';
  }
  if (!UNIT_IDS.has(input.wavelengthUnit as WavelengthUnit)) {
    errors.wavelengthUnit = 'Select a wavelength unit.';
  }

  return errors;
}

export function hasNoteFrequencyErrors(
  errors: NoteFrequencyFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateNoteFrequency(input: NoteFrequencyInput): {
  errors: NoteFrequencyFieldErrors;
  result: NoteFrequencyResult | null;
} {
  const errors = validateNoteFrequencyInput(input);
  if (hasNoteFrequencyErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return {
      errors,
      result: calculateNoteFrequency({
        note: input.note,
        octave: input.octave as OctaveOption,
        precision: input.precision as PrecisionOption,
        wavelengthUnit: input.wavelengthUnit,
      }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

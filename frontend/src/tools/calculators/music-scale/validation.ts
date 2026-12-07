import { calculateMusicScale } from './calculation';
import { getScaleDef } from './scales';
import {
  DISPLAY_MODES,
  ROOT_OPTIONS,
  type MusicScaleFieldErrors,
  type MusicScaleInput,
  type MusicScaleResult,
  type RootOptionId,
  type ScaleId,
} from './types';

const ROOTS = new Set(ROOT_OPTIONS.map((r) => r.id));
const DISPLAYS = new Set(DISPLAY_MODES.map((d) => d.id));

export function validateMusicScaleInput(
  input: MusicScaleInput,
): MusicScaleFieldErrors {
  const errors: MusicScaleFieldErrors = {};
  if (!ROOTS.has(input.root as RootOptionId)) {
    errors.root = 'Select a root note.';
  }
  try {
    const def = getScaleDef(input.scaleId as ScaleId);
    if (!def.variations.includes(input.variation)) {
      errors.variation = 'Select a valid variation for this scale.';
    }
  } catch {
    errors.scaleId = 'Select a supported scale type.';
  }
  if (!DISPLAYS.has(input.display)) {
    errors.display = 'Select a display preference.';
  }
  return errors;
}

export function hasMusicScaleErrors(errors: MusicScaleFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateMusicScale(input: MusicScaleInput): {
  errors: MusicScaleFieldErrors;
  result: MusicScaleResult | null;
} {
  const errors = validateMusicScaleInput(input);
  if (hasMusicScaleErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateMusicScale(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

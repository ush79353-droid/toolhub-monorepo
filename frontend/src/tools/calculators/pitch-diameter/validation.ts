import { calculatePitchDiameter } from './calculation';
import type {
  PitchDiameterFieldErrors,
  PitchDiameterInput,
  PitchDiameterResult,
} from './types';

export interface PitchDiameterValidation {
  isValid: boolean;
  errors: PitchDiameterFieldErrors;
  result: PitchDiameterResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validatePitchDiameterInput(
  input: PitchDiameterInput,
): PitchDiameterValidation {
  const pitch = parseNum(input.pitchMm);
  const major = parseNum(input.majorDiameterMm);

  if (pitch.blank && major.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PitchDiameterFieldErrors = {};

  if (pitch.blank || pitch.invalid || pitch.value === null || !(pitch.value > 0)) {
    errors.pitchMm = 'Select a positive thread pitch.';
  }
  if (
    major.blank ||
    major.invalid ||
    major.value === null ||
    !(major.value > 0)
  ) {
    errors.majorDiameterMm = 'Enter a positive basic major diameter.';
  } else if (
    pitch.value !== null &&
    pitch.value > 0 &&
    !(major.value > pitch.value)
  ) {
    errors.majorDiameterMm = 'Major diameter must exceed pitch.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePitchDiameter({
      mode: input.mode,
      pitchMm: pitch.value!,
      majorDiameterMm: major.value!,
      externalGrade: input.externalGrade,
      externalPosition: input.externalPosition,
      internalGrade: input.internalGrade,
      internalPosition: input.internalPosition,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

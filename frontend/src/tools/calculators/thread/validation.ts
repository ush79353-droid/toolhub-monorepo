import { calculateThread } from './calculation';
import type {
  ExternalPosition,
  InternalPosition,
  ThreadFieldErrors,
  ThreadInput,
  ThreadMode,
  ThreadResult,
} from './types';
import {
  EXTERNAL_MAJOR_GRADES,
  EXTERNAL_PITCH_GRADES,
  INTERNAL_MINOR_GRADES,
  INTERNAL_PITCH_GRADES,
  PITCH_OPTIONS_MM,
} from './types';

export interface ThreadValidation {
  isValid: boolean;
  errors: ThreadFieldErrors;
  result: ThreadResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

const EXT_POS = new Set(['e', 'f', 'g', 'h']);
const INT_POS = new Set(['G', 'H']);
const MODES = new Set(['external', 'internal', 'both']);

export function validateThreadInput(input: ThreadInput): ThreadValidation {
  const pitch = parseNum(input.pitchMm);
  const major = parseNum(input.majorDiameterMm);

  if (pitch.blank || major.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ThreadFieldErrors = {};
  if (!MODES.has(input.mode)) errors.form = 'Choose a calculation mode.';

  if (
    pitch.invalid ||
    pitch.value === null ||
    !(pitch.value > 0) ||
    !PITCH_OPTIONS_MM.includes(pitch.value as (typeof PITCH_OPTIONS_MM)[number])
  ) {
    // allow any positive pitch if typed, but prefer known list
    if (pitch.invalid || pitch.value === null || !(pitch.value > 0)) {
      errors.pitchMm = 'Enter a positive pitch.';
    }
  }

  if (major.invalid || major.value === null || !(major.value > 0)) {
    errors.majorDiameterMm = 'Enter a positive major diameter.';
  }

  const needExt = input.mode === 'external' || input.mode === 'both';
  const needInt = input.mode === 'internal' || input.mode === 'both';

  let extPitchGrade: number | undefined;
  let extMajorGrade: number | undefined;
  let intPitchGrade: number | undefined;
  let intMinorGrade: number | undefined;

  if (needExt) {
    const ep = parseNum(input.extPitchGrade);
    const em = parseNum(input.extMajorGrade);
    if (
      ep.blank ||
      ep.invalid ||
      ep.value === null ||
      !(EXTERNAL_PITCH_GRADES as readonly number[]).includes(ep.value)
    ) {
      errors.extPitchGrade = 'Choose a valid pitch diameter grade.';
    } else extPitchGrade = ep.value;
    if (
      em.blank ||
      em.invalid ||
      em.value === null ||
      !(EXTERNAL_MAJOR_GRADES as readonly number[]).includes(em.value)
    ) {
      errors.extMajorGrade = 'Choose a valid major diameter grade (4, 6, or 8).';
    } else extMajorGrade = em.value;
    if (!EXT_POS.has(input.extPosition)) {
      errors.form = 'Choose an external tolerance position.';
    }
  }

  if (needInt) {
    const ip = parseNum(input.intPitchGrade);
    const im = parseNum(input.intMinorGrade);
    if (
      ip.blank ||
      ip.invalid ||
      ip.value === null ||
      !(INTERNAL_PITCH_GRADES as readonly number[]).includes(ip.value)
    ) {
      errors.intPitchGrade = 'Choose a valid internal pitch grade.';
    } else intPitchGrade = ip.value;
    if (
      im.blank ||
      im.invalid ||
      im.value === null ||
      !(INTERNAL_MINOR_GRADES as readonly number[]).includes(im.value)
    ) {
      errors.intMinorGrade = 'Choose a valid internal minor grade.';
    } else intMinorGrade = im.value;
    if (!INT_POS.has(input.intPosition)) {
      errors.form = 'Choose an internal tolerance position.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateThread({
      mode: input.mode as ThreadMode,
      pitchMm: pitch.value!,
      majorDiameterMm: major.value!,
      extPitchGrade,
      extMajorGrade,
      extPosition: input.extPosition as ExternalPosition,
      intPitchGrade,
      intMinorGrade,
      intPosition: input.intPosition as InternalPosition,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

import { calculateWoodFence } from './calculation';
import type {
  WoodFenceFieldErrors,
  WoodFenceInput,
  WoodFenceResult,
} from './types';

export interface WoodFenceValidation {
  isValid: boolean;
  errors: WoodFenceFieldErrors;
  result: WoodFenceResult | null;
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

function requirePos(
  errors: WoodFenceFieldErrors,
  key: keyof WoodFenceInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    !(parsed.value > 0)
  ) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateWoodFenceInput(
  input: WoodFenceInput,
): WoodFenceValidation {
  if (
    [input.lengthM, input.postSpacingM, input.heightM].every(
      (f) => f.trim() === '',
    )
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: WoodFenceFieldErrors = {};
  const lengthM = requirePos(errors, 'lengthM', input.lengthM, 'fence length');
  const postSpacingM = requirePos(
    errors,
    'postSpacingM',
    input.postSpacingM,
    'post spacing',
  );
  const heightM = requirePos(errors, 'heightM', input.heightM, 'fence height');
  const railsParsed = parseNum(input.railsPerSection);
  let railsPerSection: number | null = null;
  if (
    railsParsed.blank ||
    railsParsed.invalid ||
    railsParsed.value === null ||
    !(railsParsed.value > 0) ||
    !Number.isInteger(railsParsed.value)
  ) {
    errors.railsPerSection = 'Enter a positive whole number of rails.';
  } else {
    railsPerSection = railsParsed.value;
  }
  const picketWidthCm = requirePos(
    errors,
    'picketWidthCm',
    input.picketWidthCm,
    'picket width',
  );
  const spacingParsed = parseNum(input.picketSpacingCm);
  let picketSpacingCm: number | null = null;
  if (
    spacingParsed.blank ||
    spacingParsed.invalid ||
    spacingParsed.value === null ||
    spacingParsed.value < 0
  ) {
    errors.picketSpacingCm = 'Enter a non-negative picket spacing.';
  } else {
    picketSpacingCm = spacingParsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateWoodFence({
      lengthM: lengthM!,
      postSpacingM: postSpacingM!,
      heightM: heightM!,
      railsPerSection: railsPerSection!,
      picketWidthM: picketWidthCm! / 100,
      picketSpacingM: picketSpacingCm! / 100,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate wood fence.',
      },
      result: null,
    };
  }
}

import { calculatePrivacyFence } from './calculation';
import type { PrivacyFenceFieldErrors, PrivacyFenceInput, PrivacyFenceResult } from './types';

export interface PrivacyFenceValidation {
  isValid: boolean;
  errors: PrivacyFenceFieldErrors;
  result: PrivacyFenceResult | null;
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

export function validatePrivacyPrivacyFenceInput(input: PrivacyFenceInput): PrivacyFenceValidation {
  const L = parseNum(input.lengthM);
  if (L.blank && parseNum(input.heightM).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PrivacyFenceFieldErrors = {};
  const requirePos = (
    key: keyof PrivacyFenceInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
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
  };

  const length = requirePos('lengthM', L, 'fence length');
  const spacing = requirePos(
    'postSpacingM',
    parseNum(input.postSpacingM),
    'post spacing',
  );
  const height = requirePos('heightM', parseNum(input.heightM), 'fence height');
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

  const picketWcm = requirePos(
    'picketWidthCm',
    parseNum(input.picketWidthCm),
    'picket width',
  );
  const gap = parseNum(input.picketSpacingCm);
  let picketSpacingCm: number | null = null;
  if (gap.blank) {
    picketSpacingCm = 0;
  } else if (gap.invalid || gap.value === null || gap.value < 0) {
    errors.picketSpacingCm = 'Enter a non-negative picket spacing.';
  } else {
    picketSpacingCm = gap.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePrivacyFence({
      lengthM: length!,
      postSpacingM: spacing!,
      heightM: height!,
      railsPerSection: railsPerSection!,
      picketWidthM: picketWcm! / 100,
      picketSpacingM: picketSpacingCm! / 100,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate fence.',
      },
      result: null,
    };
  }
}

import { calculateSpindleSpacing } from './calculation';
import type {
  SpindleSpacingFieldErrors,
  SpindleSpacingInput,
  SpindleSpacingResult,
} from './types';

export interface SpindleSpacingValidation {
  isValid: boolean;
  errors: SpindleSpacingFieldErrors;
  result: SpindleSpacingResult | null;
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

export function validateSpindleSpacingInput(
  input: SpindleSpacingInput,
): SpindleSpacingValidation {
  const d = parseNum(input.insideDistanceM);
  if (d.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SpindleSpacingFieldErrors = {};
  const requirePos = (
    key: keyof SpindleSpacingInput,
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

  const insideM = requirePos('insideDistanceM', d, 'inside railing distance');
  const widthCm = requirePos(
    'spindleWidthCm',
    parseNum(input.spindleWidthCm),
    'spindle width',
  );
  const maxCm = requirePos(
    'maxSpacingCm',
    parseNum(input.maxSpacingCm),
    'maximum spacing',
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSpindleSpacing({
      insideDistanceCm: insideM! * 100,
      spindleWidthCm: widthCm!,
      maxSpacingCm: maxCm!,
      spacingOption: input.spacingOption,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate spindle spacing.',
      },
      result: null,
    };
  }
}

import { calculateBowlSegment } from './calculation';
import type {
  BowlSegmentFieldErrors,
  BowlSegmentInput,
  BowlSegmentResult,
} from './types';

export interface BowlSegmentValidation {
  isValid: boolean;
  errors: BowlSegmentFieldErrors;
  result: BowlSegmentResult | null;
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

export function validateBowlSegmentInput(
  input: BowlSegmentInput,
): BowlSegmentValidation {
  if (
    [
      input.segments,
      input.outerRadiusCm,
      input.ringThicknessCm,
      input.innerRadiusCm,
    ].every((f) => f.trim() === '')
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BowlSegmentFieldErrors = {};
  const nParsed = parseNum(input.segments);
  let segments: number | null = null;
  if (
    nParsed.blank ||
    nParsed.invalid ||
    nParsed.value === null ||
    !(nParsed.value >= 3) ||
    !Number.isInteger(nParsed.value)
  ) {
    errors.segments = 'Enter an integer number of segments (≥ 3).';
  } else {
    segments = nParsed.value;
  }

  const requirePos = (
    key: keyof BowlSegmentInput,
    raw: string,
    label: string,
  ): number | null => {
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
  };

  const parseNonNeg = (
    key: keyof BowlSegmentInput,
    raw: string,
    label: string,
    defaultZero = true,
  ): number | null => {
    const parsed = parseNum(raw);
    if (parsed.blank) return defaultZero ? 0 : null;
    if (parsed.invalid || parsed.value === null || parsed.value < 0) {
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const outerRadiusCm = requirePos(
    'outerRadiusCm',
    input.outerRadiusCm,
    'outer radius',
  );
  const outerFudgeCm = parseNonNeg(
    'outerFudgeCm',
    input.outerFudgeCm,
    'outer fudge',
  );
  const innerFudgeCm = parseNonNeg(
    'innerFudgeCm',
    input.innerFudgeCm,
    'inner fudge',
  );

  const ringParsed = parseNum(input.ringThicknessCm);
  let ringThicknessCm: number | undefined;
  if (!ringParsed.blank) {
    if (
      ringParsed.invalid ||
      ringParsed.value === null ||
      !(ringParsed.value > 0)
    ) {
      errors.ringThicknessCm = 'Enter a positive ring thickness.';
    } else {
      ringThicknessCm = ringParsed.value;
    }
  }

  const innerParsed = parseNum(input.innerRadiusCm);
  let innerRadiusCm: number | undefined;
  if (!innerParsed.blank) {
    if (
      innerParsed.invalid ||
      innerParsed.value === null ||
      !(innerParsed.value > 0)
    ) {
      errors.innerRadiusCm = 'Enter a positive inner radius.';
    } else {
      innerRadiusCm = innerParsed.value;
    }
  }

  if (ringThicknessCm === undefined && innerRadiusCm === undefined) {
    errors.form = 'Enter ring thickness and/or inner ring radius.';
  }

  if (
    Object.keys(errors).length > 0 ||
    segments === null ||
    outerRadiusCm === null ||
    outerFudgeCm === null ||
    innerFudgeCm === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBowlSegment({
      segments,
      outerRadiusCm,
      outerFudgeCm,
      ringThicknessCm,
      innerRadiusCm,
      innerFudgeCm,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate bowl segments.',
      },
      result: null,
    };
  }
}

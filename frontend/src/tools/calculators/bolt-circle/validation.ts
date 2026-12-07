import { calculateBoltCircle } from './calculation';
import type {
  BoltCircleFieldErrors,
  BoltCircleInput,
  BoltCircleResult,
} from './types';

export interface BoltCircleValidation {
  isValid: boolean;
  errors: BoltCircleFieldErrors;
  result: BoltCircleResult | null;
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

export function validateBoltCircleInput(
  input: BoltCircleInput,
): BoltCircleValidation {
  if (
    [
      input.holeCount,
      input.firstAngleDeg,
      input.offsetXMm,
      input.offsetYMm,
      input.radiusMm,
    ].every((f) => f.trim() === '')
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoltCircleFieldErrors = {};
  const nParsed = parseNum(input.holeCount);
  let holeCount: number | null = null;
  if (
    nParsed.blank ||
    nParsed.invalid ||
    nParsed.value === null ||
    !(nParsed.value >= 1) ||
    !Number.isInteger(nParsed.value)
  ) {
    errors.holeCount = 'Enter a positive whole number of holes.';
  } else {
    holeCount = nParsed.value;
  }

  const parseFinite = (
    key: keyof BoltCircleInput,
    raw: string,
    label: string,
    allowBlank = false,
  ): number | null => {
    const parsed = parseNum(raw);
    if (parsed.blank) {
      if (!allowBlank) errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null) {
      errors[key] = `Enter a valid ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const firstAngleDeg = parseFinite(
    'firstAngleDeg',
    input.firstAngleDeg,
    'first-hole angle',
  );
  const offsetXMm = parseFinite('offsetXMm', input.offsetXMm, 'x offset');
  const offsetYMm = parseFinite('offsetYMm', input.offsetYMm, 'y offset');
  const rParsed = parseNum(input.radiusMm);
  let radiusMm: number | null = null;
  if (
    rParsed.blank ||
    rParsed.invalid ||
    rParsed.value === null ||
    rParsed.value < 0
  ) {
    errors.radiusMm = 'Enter a non-negative radius.';
  } else {
    radiusMm = rParsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBoltCircle({
      holeCount: holeCount!,
      firstAngleDeg: firstAngleDeg!,
      offsetXMm: offsetXMm!,
      offsetYMm: offsetYMm!,
      radiusMm: radiusMm!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate bolt circle.',
      },
      result: null,
    };
  }
}

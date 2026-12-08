import { calculateMaximumClassroomCapacity } from './calculation';
import type {
  ClassroomSpacingFieldErrors,
  ClassroomSpacingInput,
  ClassroomSpacingResult,
} from './types';

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parseNonNegative(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function validateClassroomSpacingInput(
  input: ClassroomSpacingInput,
): ClassroomSpacingFieldErrors {
  const errors: ClassroomSpacingFieldErrors = {};

  if (input.socialDistance.trim() && parsePositive(input.socialDistance) == null) {
    errors.socialDistance = 'Enter a distance greater than 0 m.';
  }
  if (input.areaLength.trim() && parsePositive(input.areaLength) == null) {
    errors.areaLength = 'Enter a length greater than 0 m.';
  }
  if (input.areaWidth.trim() && parsePositive(input.areaWidth) == null) {
    errors.areaWidth = 'Enter a width greater than 0 m.';
  }
  if (input.deskLength.trim() && parsePositive(input.deskLength) == null) {
    errors.deskLength = 'Enter a desk length greater than 0 m.';
  }
  if (input.deskWidth.trim() && parsePositive(input.deskWidth) == null) {
    errors.deskWidth = 'Enter a desk width greater than 0 m.';
  }
  if (input.gapSide.trim() && parseNonNegative(input.gapSide) == null) {
    errors.gapSide = 'Enter a clearance ≥ 0 m.';
  }
  if (input.gapFront.trim() && parseNonNegative(input.gapFront) == null) {
    errors.gapFront = 'Enter a clearance ≥ 0 m.';
  }

  return errors;
}

export function evaluateClassroomSpacing(input: ClassroomSpacingInput): {
  errors: ClassroomSpacingFieldErrors;
  result: ClassroomSpacingResult | null;
  incomplete: boolean;
} {
  const errors = validateClassroomSpacingInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const socialDistance = parsePositive(input.socialDistance);
  const areaLength = parsePositive(input.areaLength);
  const areaWidth = parsePositive(input.areaWidth);
  const deskLength = parsePositive(input.deskLength);
  const deskWidth = parsePositive(input.deskWidth);
  const gapSide = parseNonNegative(input.gapSide);
  const gapFront = parseNonNegative(input.gapFront);

  if (
    socialDistance == null ||
    areaLength == null ||
    areaWidth == null ||
    deskLength == null ||
    deskWidth == null ||
    gapSide == null ||
    gapFront == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = calculateMaximumClassroomCapacity({
    mode: input.mode,
    length: areaLength,
    width: areaWidth,
    deskLength,
    deskWidth,
    gapFront,
    gapSide,
    socialDistance,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate capacity from the provided values.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyClassroomSpacingEdit(
  prev: ClassroomSpacingInput,
  patch: Partial<ClassroomSpacingInput>,
): ClassroomSpacingInput {
  return { ...prev, ...patch };
}

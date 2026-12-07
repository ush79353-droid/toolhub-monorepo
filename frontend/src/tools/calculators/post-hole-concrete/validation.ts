import { calculatePostHoleConcrete } from './calculation';
import type {
  PostHoleConcreteFieldErrors,
  PostHoleConcreteInput,
  PostHoleConcreteResult,
} from './types';

export interface PostHoleConcreteValidation {
  isValid: boolean;
  errors: PostHoleConcreteFieldErrors;
  result: PostHoleConcreteResult | null;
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

export function validatePostHoleConcreteInput(
  input: PostHoleConcreteInput,
): PostHoleConcreteValidation {
  const depth = parseNum(input.depthM);
  const count = parseNum(input.postCount);
  const width = parseNum(input.widthCm);
  const thickness = parseNum(input.thicknessCm);
  const diameter = parseNum(input.diameterCm);

  const shapeDimsBlank =
    input.shape === 'cuboid'
      ? width.blank || thickness.blank
      : diameter.blank;

  if (shapeDimsBlank || depth.blank || count.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PostHoleConcreteFieldErrors = {};

  if (input.shape === 'cuboid') {
    if (width.invalid || width.value === null || !(width.value > 0)) {
      errors.widthCm = 'Enter a positive post width.';
    }
    if (
      thickness.invalid ||
      thickness.value === null ||
      !(thickness.value > 0)
    ) {
      errors.thicknessCm = 'Enter a positive post thickness.';
    }
  } else if (
    diameter.invalid ||
    diameter.value === null ||
    !(diameter.value > 0)
  ) {
    errors.diameterCm = 'Enter a positive post diameter.';
  }

  if (depth.invalid || depth.value === null || !(depth.value > 0)) {
    errors.depthM = 'Enter a positive post depth.';
  }
  if (
    count.invalid ||
    count.value === null ||
    !(count.value > 0) ||
    !Number.isInteger(count.value)
  ) {
    errors.postCount = 'Enter a positive whole number of posts.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePostHoleConcrete({
      shape: input.shape,
      widthM: width.value != null ? width.value / 100 : undefined,
      thicknessM: thickness.value != null ? thickness.value / 100 : undefined,
      diameterM: diameter.value != null ? diameter.value / 100 : undefined,
      depthM: depth.value!,
      postCount: count.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Could not calculate post-hole concrete.',
      },
      result: null,
    };
  }
}

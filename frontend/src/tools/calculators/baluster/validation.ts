import { calculateBaluster } from './calculation';
import type {
  BalusterFieldErrors,
  BalusterInput,
  BalusterResult,
} from './types';

export interface BalusterValidation {
  isValid: boolean;
  errors: BalusterFieldErrors;
  result: BalusterResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateBalusterInput(input: BalusterInput): BalusterValidation {
  const railing = parseNumber(input.railingLength);
  const posts = parseNumber(input.postCount);
  const postW = parseNumber(input.postWidth);
  const balW = parseNumber(input.balusterWidth);
  const spacing = parseNumber(input.spacing);

  if (
    railing.blank &&
    posts.blank &&
    postW.blank &&
    balW.blank &&
    spacing.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BalusterFieldErrors = {};
  if (
    railing.blank ||
    railing.invalid ||
    railing.value === null ||
    railing.value <= 0
  ) {
    errors.railingLength = 'Enter a positive railing length.';
  }
  if (
    posts.blank ||
    posts.invalid ||
    posts.value === null ||
    posts.value < 0 ||
    !Number.isInteger(posts.value)
  ) {
    errors.postCount = 'Enter a whole number of posts (0 or more).';
  }
  if (
    postW.blank ||
    postW.invalid ||
    postW.value === null ||
    postW.value < 0
  ) {
    errors.postWidth = 'Enter a non-negative post width.';
  }
  if (
    balW.blank ||
    balW.invalid ||
    balW.value === null ||
    balW.value <= 0
  ) {
    errors.balusterWidth = 'Enter a positive baluster width.';
  }
  if (
    spacing.blank ||
    spacing.invalid ||
    spacing.value === null ||
    spacing.value < 0
  ) {
    errors.spacing = 'Enter a non-negative baluster spacing.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBaluster({
      railingLength: railing.value!,
      railingUnit: input.railingUnit,
      postCount: posts.value!,
      postWidth: postW.value!,
      postUnit: input.postUnit,
      balusterWidth: balW.value!,
      balusterUnit: input.balusterUnit,
      spacing: spacing.value!,
      spacingUnit: input.spacingUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate balusters.',
      },
      result: null,
    };
  }
}

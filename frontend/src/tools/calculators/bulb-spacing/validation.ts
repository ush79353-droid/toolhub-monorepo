import { calculateBulbSpacing } from './calculation';
import type {
  BulbSpacingFieldErrors,
  BulbSpacingInput,
  BulbSpacingResult,
} from './types';

export interface BulbSpacingValidation {
  isValid: boolean;
  errors: BulbSpacingFieldErrors;
  result: BulbSpacingResult | null;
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

export function validateBulbSpacingInput(
  input: BulbSpacingInput,
): BulbSpacingValidation {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const border = parseNum(input.borderM);
  const spacing = parseNum(input.plantSpacingCm);
  const row = parseNum(input.rowSpacingCm);

  if (length.blank || width.blank || spacing.blank) {
    return { isValid: false, errors: {}, result: null };
  }
  if (input.grid === 'rectangular' && row.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BulbSpacingFieldErrors = {};
  if (length.invalid || length.value === null || !(length.value > 0)) {
    errors.lengthM = 'Enter a positive length (m).';
  }
  if (width.invalid || width.value === null || !(width.value > 0)) {
    errors.widthM = 'Enter a positive width (m).';
  }
  const borderVal = border.blank ? 0 : border.value;
  if (
    (!border.blank && (border.invalid || border.value === null)) ||
    (borderVal != null && borderVal < 0)
  ) {
    errors.borderM = 'Border must be ≥ 0.';
  }
  if (spacing.invalid || spacing.value === null || !(spacing.value > 0)) {
    errors.plantSpacingCm = 'Enter a positive plant spacing (cm).';
  }
  if (input.grid === 'rectangular') {
    if (row.invalid || row.value === null || !(row.value > 0)) {
      errors.rowSpacingCm = 'Enter a positive row spacing (cm).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBulbSpacing({
      grid: input.grid,
      lengthM: length.value!,
      widthM: width.value!,
      borderM: borderVal ?? 0,
      plantSpacingCm: spacing.value!,
      rowSpacingCm: input.grid === 'rectangular' ? row.value : null,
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

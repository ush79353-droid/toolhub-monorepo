import { calculateVinylFence } from './calculation';
import type {
  VinylFenceFieldErrors,
  VinylFenceInput,
  VinylFenceResult,
} from './types';

export interface VinylFenceValidation {
  isValid: boolean;
  errors: VinylFenceFieldErrors;
  result: VinylFenceResult | null;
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
  errors: VinylFenceFieldErrors,
  key: keyof VinylFenceInput,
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

export function validateVinylFenceInput(
  input: VinylFenceInput,
): VinylFenceValidation {
  if (
    [
      input.fenceLengthM,
      input.fenceHeightM,
      input.panelLengthM,
      input.panelHeightCm,
      input.columnWidthCm,
    ].every((f) => f.trim() === '')
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: VinylFenceFieldErrors = {};
  const fenceLengthM = requirePos(
    errors,
    'fenceLengthM',
    input.fenceLengthM,
    'fence length',
  );
  const fenceHeightM = requirePos(
    errors,
    'fenceHeightM',
    input.fenceHeightM,
    'fence height',
  );
  const panelLengthM = requirePos(
    errors,
    'panelLengthM',
    input.panelLengthM,
    'panel length',
  );
  const panelHeightCm = requirePos(
    errors,
    'panelHeightCm',
    input.panelHeightCm,
    'panel height',
  );
  const columnWidthCm = requirePos(
    errors,
    'columnWidthCm',
    input.columnWidthCm,
    'column width',
  );

  if (
    fenceLengthM != null &&
    columnWidthCm != null &&
    !(fenceLengthM > columnWidthCm / 100)
  ) {
    errors.fenceLengthM = 'Fence length must exceed column width.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateVinylFence({
      fenceLengthM: fenceLengthM!,
      fenceHeightM: fenceHeightM!,
      panelLengthM: panelLengthM!,
      panelHeightM: panelHeightCm! / 100,
      columnWidthM: columnWidthCm! / 100,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate vinyl fence.',
      },
      result: null,
    };
  }
}

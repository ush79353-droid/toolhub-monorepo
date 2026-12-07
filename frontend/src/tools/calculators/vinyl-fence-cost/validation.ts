import { calculateVinylFenceCost } from './calculation';
import type {
  VinylFenceCostFieldErrors,
  VinylFenceCostInput,
  VinylFenceCostResult,
} from './types';

export interface VinylFenceCostValidation {
  isValid: boolean;
  errors: VinylFenceCostFieldErrors;
  result: VinylFenceCostResult | null;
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
  errors: VinylFenceCostFieldErrors,
  key: keyof VinylFenceCostInput,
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

function requireNonNeg(
  errors: VinylFenceCostFieldErrors,
  key: keyof VinylFenceCostInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    parsed.value < 0
  ) {
    errors[key] = `Enter a non-negative ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateVinylFenceCostInput(
  input: VinylFenceCostInput,
): VinylFenceCostValidation {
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

  const errors: VinylFenceCostFieldErrors = {};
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
  const priceColumnPkr = requireNonNeg(
    errors,
    'priceColumnPkr',
    input.priceColumnPkr,
    'column price',
  );
  const pricePanelPkr = requireNonNeg(
    errors,
    'pricePanelPkr',
    input.pricePanelPkr,
    'panel price',
  );
  const priceTieBeamPkr = requireNonNeg(
    errors,
    'priceTieBeamPkr',
    input.priceTieBeamPkr,
    'tie beam price',
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateVinylFenceCost({
      fenceLengthM: fenceLengthM!,
      fenceHeightM: fenceHeightM!,
      panelLengthM: panelLengthM!,
      panelHeightM: panelHeightCm! / 100,
      columnWidthM: columnWidthCm! / 100,
      priceColumnPkr: priceColumnPkr!,
      pricePanelPkr: pricePanelPkr!,
      priceTieBeamPkr: priceTieBeamPkr!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate vinyl fence cost.',
      },
      result: null,
    };
  }
}

/**
 * Tablecloth Size Calculator — input parsing and validation.
 */

import {
  calculateTablecloth,
  convertLengthToMm,
  resolveDropMm,
} from './calculation';
import type {
  LengthUnit,
  TableclothFieldErrors,
  TableclothInput,
  TableclothResult,
} from './types';

const MAX_MM = 20000;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function positive(
  raw: string,
  unit: LengthUnit,
  label: string,
  required: boolean,
  allowZero = false,
): { mm: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    return required
      ? { mm: null, error: `Enter ${label}.` }
      : { mm: null };
  }
  const n = parseNumber(raw);
  if (n == null) return { mm: null, error: `Enter a valid ${label}.` };
  if (n < 0 || (!allowZero && n === 0)) {
    return {
      mm: null,
      error: allowZero
        ? `${label} cannot be negative.`
        : `${label} must be greater than zero.`,
    };
  }
  const mm = convertLengthToMm(n, unit);
  if (mm > MAX_MM) {
    return { mm: null, error: `${label} is unrealistically large.` };
  }
  return { mm };
}

export function validateTableclothInputs(input: TableclothInput): {
  errors: TableclothFieldErrors;
  result: TableclothResult | null;
} {
  const errors: TableclothFieldErrors = {};
  const unit = input.unit;
  const shape = input.shape;

  const needLw =
    shape === 'rectangle' || shape === 'oval' || shape === 'square';
  const needW = shape === 'rectangle' || shape === 'oval';
  const needD = shape === 'round';
  const needHeight = input.dropStyle === 'floor-length';

  const length = positive(
    input.length,
    unit,
    shape === 'square' ? 'Side length' : 'Table length',
    needLw,
  );
  if (length.error) errors.length = length.error;

  const width = positive(input.width, unit, 'Table width', needW);
  if (width.error) errors.width = width.error;

  const diameter = positive(input.diameter, unit, 'Table diameter', needD);
  if (diameter.error) errors.diameter = diameter.error;

  const height = positive(input.height, unit, 'Table height', needHeight);
  if (height.error) errors.height = height.error;

  const customDrop = positive(
    input.customDrop,
    unit,
    'Custom drop',
    input.dropStyle === 'custom',
    true,
  );
  if (customDrop.error) errors.customDrop = customDrop.error;

  const clearance = positive(
    input.floorClearance || '0',
    unit,
    'Floor clearance',
    false,
    true,
  );
  if (clearance.error) errors.floorClearance = clearance.error;

  if (
    needHeight &&
    height.mm != null &&
    clearance.mm != null &&
    clearance.mm > height.mm
  ) {
    errors.floorClearance =
      'Floor clearance cannot be greater than table height.';
  }

  // Oval: if width > length, swap conceptually with a note via warning in result
  let lengthMm = length.mm;
  let widthMm = width.mm;
  if (
    shape === 'oval' &&
    lengthMm != null &&
    widthMm != null &&
    widthMm > lengthMm
  ) {
    const tmp = lengthMm;
    lengthMm = widthMm;
    widthMm = tmp;
  }

  const hem = positive(
    input.hemAllowance || '0',
    unit,
    'Hem allowance',
    false,
    true,
  );
  if (hem.error) errors.hemAllowance = hem.error;

  const fabricW = positive(
    input.fabricWidth,
    unit,
    'Fabric width',
    input.showFabric,
  );
  if (fabricW.error) errors.fabricWidth = fabricW.error;

  let shrinkage = 0;
  if (input.shrinkagePercent.trim() !== '') {
    const s = parseNumber(input.shrinkagePercent);
    if (s == null || s < 0 || s > 50) {
      errors.shrinkagePercent = 'Shrinkage must be 0–50%.';
    } else {
      shrinkage = s;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const dropMm = resolveDropMm({
    dropStyle: input.dropStyle,
    customDropMm: customDrop.mm,
    heightMm: height.mm,
    floorClearanceMm: clearance.mm ?? 0,
  });

  if (dropMm == null || dropMm < 0) {
    return {
      errors: {
        form:
          input.dropStyle === 'floor-length'
            ? 'Enter table height for floor-length drop.'
            : 'Enter a valid drop.',
        ...(input.dropStyle === 'floor-length' && !height.mm
          ? { height: 'Enter table height.' }
          : {}),
      },
      result: null,
    };
  }

  const result = calculateTablecloth({
    shape,
    dropStyle: input.dropStyle,
    dropMm,
    lengthMm: shape === 'square' ? length.mm : lengthMm,
    widthMm: shape === 'square' ? length.mm : widthMm,
    diameterMm: diameter.mm,
    heightMm: height.mm,
    floorClearanceMm: clearance.mm,
    hemAllowanceMm: hem.mm,
    fabricWidthMm: fabricW.mm,
    shrinkagePercent: shrinkage,
    showFabric: input.showFabric,
  });

  if (
    shape === 'oval' &&
    length.mm != null &&
    width.mm != null &&
    width.mm > length.mm
  ) {
    result.warnings = [
      'Entered width was greater than length — axes were ordered as major ≥ minor for the oval model.',
      ...result.warnings,
    ];
  }

  return { errors: {}, result };
}

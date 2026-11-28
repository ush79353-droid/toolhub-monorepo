/**
 * Ring Size Converter — input parsing and validation.
 */

import {
  calculateFromCircumferenceMm,
  calculateFromDiameterMm,
  calculateFromKnownSize,
  convertLengthToMm,
  diameterToCircumference,
  findEntryBySystemSize,
} from './calculation';
import type {
  RingSizeFieldErrors,
  RingSizeInput,
  RingSizeResult,
} from './types';

const MAX_DIA_MM = 40;
const MIN_DIA_MM = 10;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateRingMeasurement(input: RingSizeInput): {
  errors: RingSizeFieldErrors;
  result: RingSizeResult | null;
} {
  const errors: RingSizeFieldErrors = {};
  const unit = input.measurementUnit;

  if (input.mode === 'known-size') {
    if (!input.selectedRingSize.trim()) {
      errors.selectedRingSize = 'Select a ring size.';
      return { errors, result: null };
    }
    const found = findEntryBySystemSize(
      input.selectedSystem,
      input.selectedRingSize,
    );
    if (!found) {
      errors.selectedRingSize = 'Size not in the supported chart.';
      return { errors, result: null };
    }
    const result = calculateFromKnownSize(
      input.selectedSystem,
      input.selectedRingSize,
    );
    return { errors: {}, result };
  }

  if (input.mode === 'diameter') {
    const n = parseNumber(input.diameter);
    if (n == null) {
      errors.diameter = 'Enter inside diameter.';
      return { errors, result: null };
    }
    if (n <= 0) {
      errors.diameter = 'Diameter must be greater than zero.';
      return { errors, result: null };
    }
    const mm = convertLengthToMm(n, unit);
    if (mm < MIN_DIA_MM || mm > MAX_DIA_MM) {
      errors.diameter =
        'This measurement is outside the currently supported ring size chart.';
      return { errors, result: null };
    }
    const result = calculateFromDiameterMm(mm);
    if (!result) {
      errors.diameter =
        'This measurement is outside the currently supported ring size chart.';
      return { errors, result: null };
    }
    return { errors: {}, result };
  }

  // circumference
  const n = parseNumber(input.circumference);
  if (n == null) {
    errors.circumference = 'Enter inside circumference.';
    return { errors, result: null };
  }
  if (n <= 0) {
    errors.circumference = 'Circumference must be greater than zero.';
    return { errors, result: null };
  }
  const mm = convertLengthToMm(n, unit);
  const dia = mm / Math.PI;
  if (dia < MIN_DIA_MM || dia > MAX_DIA_MM) {
    errors.circumference =
      'This measurement is outside the currently supported ring size chart.';
    return { errors, result: null };
  }
  const result = calculateFromCircumferenceMm(mm);
  if (!result) {
    errors.circumference =
      'This measurement is outside the currently supported ring size chart.';
    return { errors, result: null };
  }
  return { errors: {}, result };
}

/** Sync companion field string when user edits diameter or circumference. */
export function syncedCompanionValue(
  mode: 'diameter' | 'circumference',
  value: string,
  unit: RingSizeInput['measurementUnit'],
): string {
  const n = parseNumber(value);
  if (n == null || n <= 0) return '';
  const mm = convertLengthToMm(n, unit);
  if (mode === 'diameter') {
    const circMm = diameterToCircumference(mm);
    const display =
      unit === 'mm'
        ? circMm
        : unit === 'cm'
          ? circMm / 10
          : circMm / 25.4;
    return String(Number(display.toFixed(4)));
  }
  const diaMm = mm / Math.PI;
  const display =
    unit === 'mm' ? diaMm : unit === 'cm' ? diaMm / 10 : diaMm / 25.4;
  return String(Number(display.toFixed(4)));
}

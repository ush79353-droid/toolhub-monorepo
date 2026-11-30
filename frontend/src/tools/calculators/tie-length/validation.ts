/**
 * Tie Length Calculator — input parsing and validation.
 */

import {
  convertLengthToMm,
  estimateTieLength,
  feetAndInchesToMm,
} from './calculation';
import type {
  LengthUnit,
  TieLengthFieldErrors,
  TieLengthInput,
  TieLengthResult,
} from './types';

const MIN_HEIGHT_MM = 1200;
const MAX_HEIGHT_MM = 2300;
const MIN_NECK_MM = 280;
const MAX_NECK_MM = 600;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parseLength(
  raw: string,
  unit: LengthUnit,
  label: string,
  required: boolean,
  allowNegative = false,
): { mm: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    return required ? { mm: null, error: `Enter ${label}.` } : { mm: null };
  }
  const n = parseNumber(raw);
  if (n == null) return { mm: null, error: `Enter a valid ${label}.` };
  if (!allowNegative && n <= 0) {
    return { mm: null, error: `${label} must be greater than zero.` };
  }
  if (allowNegative && !Number.isFinite(n)) {
    return { mm: null, error: `Enter a valid ${label}.` };
  }
  const mm = convertLengthToMm(n, unit);
  return { mm };
}

export function validateTieLengthInputs(input: TieLengthInput): {
  errors: TieLengthFieldErrors;
  result: TieLengthResult | null;
} {
  const errors: TieLengthFieldErrors = {};

  let heightMm: number | null = null;

  if (input.unit === 'ft') {
    const feet = parseNumber(input.height);
    const inches = parseNumber(input.heightInches || '0');
    if (feet == null && input.height.trim() === '') {
      errors.height = 'Enter height in feet.';
    } else if (feet == null || feet < 0) {
      errors.height = 'Enter a valid height in feet.';
    } else if (inches == null || inches < 0 || inches >= 12) {
      errors.heightInches = 'Inches must be 0–11.99.';
    } else {
      heightMm = feetAndInchesToMm(feet, inches);
      if (heightMm < MIN_HEIGHT_MM || heightMm > MAX_HEIGHT_MM) {
        errors.height = 'Height is outside a useful guidance range.';
      }
    }
  } else {
    const h = parseLength(input.height, input.unit, 'Height', true);
    if (h.error) errors.height = h.error;
    else if (h.mm != null) {
      if (h.mm < MIN_HEIGHT_MM || h.mm > MAX_HEIGHT_MM) {
        errors.height = 'Height is outside a useful guidance range.';
      } else {
        heightMm = h.mm;
      }
    }
  }

  let customNeckMm: number | null = null;
  if (input.collarSize === 'custom') {
    const n = parseLength(
      input.customNeck,
      input.neckUnit,
      'Neck circumference',
      true,
    );
    if (n.error) errors.customNeck = n.error;
    else if (n.mm != null) {
      if (n.mm < MIN_NECK_MM || n.mm > MAX_NECK_MM) {
        errors.customNeck = 'Neck circumference looks unrealistic.';
      } else {
        customNeckMm = n.mm;
      }
    }
  }

  let tipOffsetMm = 0;
  if (input.tipPosition === 'custom') {
    const o = parseLength(
      input.tipOffset || '0',
      input.torsoUnit,
      'Tip offset',
      false,
      true,
    );
    if (o.error) errors.tipOffset = o.error;
    else tipOffsetMm = o.mm ?? 0;
    if (Math.abs(tipOffsetMm) > 100) {
      errors.tipOffset = 'Tip offset should stay within ±10 cm.';
    }
  }

  let collarToWaistMm: number | null = null;
  let tieWidthMm: number | null = null;

  if (input.showAdvanced) {
    const t = parseLength(
      input.collarToWaist,
      input.torsoUnit,
      'Collar-to-waistband distance',
      true,
    );
    if (t.error) errors.collarToWaist = t.error;
    else if (t.mm != null) {
      if (t.mm < 300 || t.mm > 900) {
        errors.collarToWaist =
          'Collar-to-waistband distance looks unrealistic.';
      } else {
        collarToWaistMm = t.mm;
      }
    }

    if (input.tieWidth.trim() !== '') {
      const w = parseLength(
        input.tieWidth,
        input.torsoUnit,
        'Tie width',
        false,
      );
      if (w.error) errors.tieWidth = w.error;
      else if (w.mm != null) {
        if (w.mm < 40 || w.mm > 120) {
          errors.tieWidth = 'Tie width looks unrealistic.';
        } else {
          tieWidthMm = w.mm;
        }
      }
    }
  }

  if (Object.keys(errors).length > 0 || heightMm == null) {
    return { errors, result: null };
  }

  const result = estimateTieLength({
    heightMm,
    collarSize: input.collarSize,
    customNeckMm,
    knot: input.knot,
    tipPosition: input.tipPosition,
    tipOffsetMm,
    showAdvanced: input.showAdvanced,
    collarToWaistMm,
    fabricThickness: input.fabricThickness,
    tieWidthMm,
  });

  return { errors: {}, result };
}

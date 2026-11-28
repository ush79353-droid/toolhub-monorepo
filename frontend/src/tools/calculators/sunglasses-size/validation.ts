/**
 * Sunglasses Size Calculator — input parsing and validation.
 */

import {
  calculateSunglassesSize,
  convertLengthToMm,
} from './calculation';
import type {
  FaceShape,
  LengthUnit,
  SunglassesFieldErrors,
  SunglassesInput,
  SunglassesResult,
} from './types';
import { FACE_SHAPES } from './types';

const MAX_MM = 400;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function optionalPositive(
  raw: string,
  unit: LengthUnit,
  label: string,
  allowZero = false,
): { mm: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') return { mm: null };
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

export function validateSunglassesInputs(input: SunglassesInput): {
  errors: SunglassesFieldErrors;
  result: SunglassesResult | null;
} {
  const errors: SunglassesFieldErrors = {};
  const unit = input.unit;

  if (input.mode !== 'face' && input.mode !== 'frame') {
    errors.form = 'Select a measurement method.';
  }

  const faceWidth = optionalPositive(input.faceWidth, unit, 'Face width');
  if (faceWidth.error) errors.faceWidth = faceWidth.error;

  const faceLength = optionalPositive(input.faceLength, unit, 'Face length');
  if (faceLength.error) errors.faceLength = faceLength.error;

  const templeToTemple = optionalPositive(
    input.templeToTemple,
    unit,
    'Temple-to-temple width',
  );
  if (templeToTemple.error) errors.templeToTemple = templeToTemple.error;

  const lensWidth = optionalPositive(input.lensWidth, unit, 'Lens width');
  if (lensWidth.error) errors.lensWidth = lensWidth.error;

  const bridgeWidth = optionalPositive(input.bridgeWidth, unit, 'Bridge width');
  if (bridgeWidth.error) errors.bridgeWidth = bridgeWidth.error;

  const templeLength = optionalPositive(
    input.templeLength,
    unit,
    'Temple length',
  );
  if (templeLength.error) errors.templeLength = templeLength.error;

  const lensHeight = optionalPositive(input.lensHeight, unit, 'Lens height');
  if (lensHeight.error) errors.lensHeight = lensHeight.error;

  const actualFrame = optionalPositive(
    input.actualFrameWidth,
    unit,
    'Overall frame width',
  );
  if (actualFrame.error) errors.actualFrameWidth = actualFrame.error;

  const additional = optionalPositive(
    input.additionalFrameWidth || '0',
    unit,
    'Additional frame width',
    true,
  );
  if (additional.error) errors.additionalFrameWidth = additional.error;

  let faceShape: FaceShape | null = null;
  if (input.faceShape) {
    if (!FACE_SHAPES.includes(input.faceShape as FaceShape)) {
      errors.form = 'Unsupported face shape.';
    } else {
      faceShape = input.faceShape as FaceShape;
    }
  }

  // Mode-specific requirements
  if (input.mode === 'face') {
    if (faceWidth.mm == null && templeToTemple.mm == null) {
      errors.form =
        errors.form ??
        'Enter face width or temple-to-temple width for a size recommendation.';
    }
  } else {
    if (
      (lensWidth.mm == null || bridgeWidth.mm == null) &&
      actualFrame.mm == null
    ) {
      errors.form =
        errors.form ??
        'Enter lens + bridge, or overall frame width.';
    }
  }

  if (Object.keys(errors).length > 0) {
    // Still allow partial result if only form soft-requirement — but hard field errors block
    const hard = { ...errors };
    delete hard.form;
    if (Object.keys(hard).length > 0) {
      return { errors, result: null };
    }
  }

  const result = calculateSunglassesSize({
    mode: input.mode,
    faceWidthMm: faceWidth.mm,
    faceLengthMm: faceLength.mm,
    templeToTempleMm: templeToTemple.mm,
    lensWidthMm: lensWidth.mm,
    bridgeWidthMm: bridgeWidth.mm,
    templeLengthMm: templeLength.mm,
    lensHeightMm: lensHeight.mm,
    actualFrameWidthMm: actualFrame.mm,
    additionalFrameWidthMm: additional.mm ?? 0,
    faceShape,
  });

  if (!result) {
    return {
      errors: {
        form:
          errors.form ??
          'Enter enough measurements to estimate sunglasses size.',
      },
      result: null,
    };
  }

  // Soft form message can remain alongside result
  return { errors: errors.form ? { form: errors.form } : {}, result };
}

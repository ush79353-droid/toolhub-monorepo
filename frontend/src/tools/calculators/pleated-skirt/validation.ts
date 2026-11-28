/**
 * Pleated Skirt Calculator — input parsing and validation.
 */

import {
  calculatePleatedSkirtResults,
  convertLengthToCm,
} from './calculation';
import type {
  LengthUnit,
  PleatedSkirtFieldErrors,
  PleatedSkirtInput,
  PleatedSkirtResult,
} from './types';

const MAX_CM = 2000;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function positiveInUnit(
  raw: string,
  unit: LengthUnit,
  label: string,
  allowZero = false,
): { cm: number | null; error?: string } {
  const n = parseNumber(raw);
  if (n == null) return { cm: null, error: `Enter ${label}.` };
  if (!Number.isFinite(n) || n < 0 || (!allowZero && n === 0)) {
    return {
      cm: null,
      error: allowZero
        ? `${label} cannot be negative.`
        : `${label} must be greater than zero.`,
    };
  }
  const cm = convertLengthToCm(n, unit);
  if (cm > MAX_CM) {
    return { cm: null, error: `${label} is unrealistically large.` };
  }
  return { cm };
}

export function validatePleatedSkirtInputs(input: PleatedSkirtInput): {
  errors: PleatedSkirtFieldErrors;
  result: PleatedSkirtResult | null;
} {
  const errors: PleatedSkirtFieldErrors = {};
  const unit = input.unit;

  const waist = positiveInUnit(input.waist, unit, 'Waist');
  if (waist.error) errors.waist = waist.error;

  const skirtLen = positiveInUnit(input.skirtLength, unit, 'Skirt length');
  if (skirtLen.error) errors.skirtLength = skirtLen.error;

  const seam = positiveInUnit(input.seamAllowance, unit, 'Seam allowance', true);
  if (seam.error) errors.seamAllowance = seam.error;

  const hem = positiveInUnit(input.hemAllowance, unit, 'Hem allowance', true);
  if (hem.error) errors.hemAllowance = hem.error;

  const pleatW = positiveInUnit(input.pleatWidth, unit, 'Pleat width');
  if (pleatW.error) errors.pleatWidth = pleatW.error;

  let foldDepthCm: number | null = null;
  if (input.foldDepth.trim() !== '') {
    const fd = positiveInUnit(input.foldDepth, unit, 'Fold depth');
    if (fd.error) errors.foldDepth = fd.error;
    else foldDepthCm = fd.cm;
  }

  const wbThick = positiveInUnit(
    input.waistbandThickness,
    unit,
    'Waistband thickness',
  );
  if (wbThick.error) errors.waistbandThickness = wbThick.error;

  const overlap = positiveInUnit(
    input.closureOverlap,
    unit,
    'Closure overlap',
    true,
  );
  if (overlap.error) errors.closureOverlap = overlap.error;

  let fabricWCm: number | null = null;
  if (input.showPanels) {
    const fw = positiveInUnit(
      input.availableFabricWidth,
      unit,
      'Available fabric width',
    );
    if (fw.error) errors.availableFabricWidth = fw.error;
    else fabricWCm = fw.cm;
  }

  if (input.pleatType !== 'knife' && input.pleatType !== 'box') {
    errors.form = 'Unsupported pleat type.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculatePleatedSkirtResults({
    waistCm: waist.cm!,
    skirtLengthCm: skirtLen.cm!,
    seamAllowanceCm: seam.cm!,
    hemAllowanceCm: hem.cm!,
    pleatType: input.pleatType,
    desiredPleatWidthCm: pleatW.cm!,
    foldDepthCm,
    waistbandThicknessCm: wbThick.cm!,
    waistbandConstruction: input.waistbandConstruction,
    closureOverlapCm: overlap.cm!,
    availableFabricWidthCm: input.showPanels ? fabricWCm : null,
  });

  return { errors: {}, result };
}

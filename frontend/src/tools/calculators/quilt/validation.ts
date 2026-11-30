/**
 * Quilt Calculator — input parsing and validation.
 */

import {
  calculateQuiltResults,
  convertLengthToCm,
} from './calculation';
import type {
  LengthUnit,
  QuiltFieldErrors,
  QuiltInput,
  QuiltResult,
} from './types';

const MAX_CM = 5000;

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
  allowZero = false,
): { cm: number | null; error?: string } {
  const n = parseNumber(raw);
  if (n == null) return { cm: null, error: `Enter ${label}.` };
  if (n < 0 || (!allowZero && n === 0)) {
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

export function validateQuiltInputs(input: QuiltInput): {
  errors: QuiltFieldErrors;
  result: QuiltResult | null;
} {
  const errors: QuiltFieldErrors = {};
  const unit = input.unit;

  const w = positive(input.quiltWidth, unit, 'Quilt width');
  if (w.error) errors.quiltWidth = w.error;

  const l = positive(input.quiltLength, unit, 'Quilt length');
  if (l.error) errors.quiltLength = l.error;

  const b = positive(input.boltWidth, unit, 'Bolt width');
  if (b.error) errors.boltWidth = b.error;

  const o = positive(input.additionalOverhang, unit, 'Overhang', true);
  if (o.error) errors.additionalOverhang = o.error;

  const s = positive(input.panelSeamAllowance, unit, 'Seam allowance', true);
  if (s.error) errors.panelSeamAllowance = s.error;

  if (input.fabricType !== 'backing' && input.fabricType !== 'batting') {
    errors.form = 'Unsupported fabric type.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateQuiltResults({
    fabricType: input.fabricType,
    quiltWidthCm: w.cm!,
    quiltLengthCm: l.cm!,
    boltWidthCm: b.cm!,
    fabricOrientation: input.fabricOrientation,
    overhangCm: o.cm!,
    seamAllowanceCm: s.cm!,
    purchaseIncrement: input.purchaseIncrement,
  });

  return { errors: {}, result };
}

/**
 * Quilt Binding Calculator — input parsing and validation.
 */

import {
  calculateQuiltBinding,
  convertLengthToInches,
} from './calculation';
import type {
  LengthUnit,
  QuiltBindingFieldErrors,
  QuiltBindingInput,
  QuiltBindingResult,
} from './types';

const MAX_IN = 2000;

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
): { inches: number | null; error?: string } {
  const n = parseNumber(raw);
  if (n == null) return { inches: null, error: `Enter ${label}.` };
  if (n < 0 || (!allowZero && n === 0)) {
    return {
      inches: null,
      error: allowZero
        ? `${label} cannot be negative.`
        : `${label} must be greater than zero.`,
    };
  }
  const inches = convertLengthToInches(n, unit);
  if (inches > MAX_IN) {
    return { inches: null, error: `${label} is unrealistically large.` };
  }
  return { inches };
}

export function validateBindingInputs(input: QuiltBindingInput): {
  errors: QuiltBindingFieldErrors;
  result: QuiltBindingResult | null;
} {
  const errors: QuiltBindingFieldErrors = {};
  const unit = input.unit;

  const w = positive(input.quiltWidth, unit, 'Quilt width');
  if (w.error) errors.quiltWidth = w.error;

  const l = positive(input.quiltLength, unit, 'Quilt length');
  if (l.error) errors.quiltLength = l.error;

  const s = positive(input.stripWidth, unit, 'Strip width');
  if (s.error) errors.stripWidth = s.error;

  const f = positive(input.fabricWidth, unit, 'Fabric width');
  if (f.error) errors.fabricWidth = f.error;

  const a = positive(input.additionalAllowance, unit, 'Binding allowance', true);
  if (a.error) errors.additionalAllowance = a.error;

  const j = positive(input.joiningLoss, unit, 'Joining loss', true);
  if (j.error) errors.joiningLoss = j.error;

  if (
    j.inches != null &&
    f.inches != null &&
    input.bindingType === 'straight' &&
    j.inches >= f.inches
  ) {
    errors.joiningLoss =
      'Joining loss must be less than fabric width for straight binding.';
  }

  if (input.bindingType !== 'straight' && input.bindingType !== 'bias') {
    errors.form = 'Unsupported binding type.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateQuiltBinding({
    quiltWidthIn: w.inches!,
    quiltLengthIn: l.inches!,
    stripWidthIn: s.inches!,
    fabricWidthIn: f.inches!,
    bindingType: input.bindingType,
    additionalAllowanceIn: a.inches!,
    joiningLossIn: j.inches!,
    biasCuttingMethod: input.biasCuttingMethod,
    purchaseIncrement: input.purchaseIncrement,
  });

  return { errors: {}, result };
}

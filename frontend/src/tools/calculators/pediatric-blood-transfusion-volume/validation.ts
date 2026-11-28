import {
  calculatePediatricBloodTransfusionVolume,
  lbToKg,
} from './calculation';
import type {
  PediatricBloodTransfusionVolumeFieldErrors,
  PediatricBloodTransfusionVolumeInput,
  PediatricBloodTransfusionVolumeResult,
} from './types';

export interface PediatricBloodTransfusionVolumeValidation {
  errors: PediatricBloodTransfusionVolumeFieldErrors;
  result: PediatricBloodTransfusionVolumeResult | null;
}

function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  return n;
}

export function validatePediatricBloodTransfusionVolumeInput(
  input: PediatricBloodTransfusionVolumeInput,
): PediatricBloodTransfusionVolumeValidation {
  const errors: PediatricBloodTransfusionVolumeFieldErrors = {};
  const weight = parseNumber(input.weightRaw);
  const hb = parseNumber(input.hbIncrementRaw);
  const hct = parseNumber(input.hematocritPctRaw);

  const blank =
    input.weightRaw.trim() === '' &&
    input.hbIncrementRaw.trim() === '' &&
    input.hematocritPctRaw.trim() === '';
  if (blank) return { errors: {}, result: null };

  if (weight === null) errors.weightRaw = 'Enter weight.';
  else if (Number.isNaN(weight) || weight <= 0)
    errors.weightRaw = 'Weight must be a positive number.';

  if (hb === null) errors.hbIncrementRaw = 'Enter desired hemoglobin increment.';
  else if (Number.isNaN(hb) || hb <= 0)
    errors.hbIncrementRaw = 'Hemoglobin increment must be positive.';

  if (hct === null) errors.hematocritPctRaw = 'Enter product hematocrit.';
  else if (Number.isNaN(hct))
    errors.hematocritPctRaw = 'Hematocrit must be a number.';
  else if (hct <= 0)
    errors.hematocritPctRaw = 'Product hematocrit cannot be zero or negative.';
  else if (hct > 100)
    errors.hematocritPctRaw = 'Hematocrit percent cannot exceed 100.';

  if (Object.keys(errors).length > 0) return { errors, result: null };

  const weightKg =
    input.weightUnit === 'lb' ? lbToKg(weight!) : weight!;
  if (weightKg > 200) {
    return {
      errors: { weightRaw: 'Weight is outside a plausible pediatric range.' },
      result: null,
    };
  }

  return {
    errors: {},
    result: calculatePediatricBloodTransfusionVolume({
      weightKg,
      hbIncrementGdL: hb!,
      hematocritPercent: hct!,
    }),
  };
}

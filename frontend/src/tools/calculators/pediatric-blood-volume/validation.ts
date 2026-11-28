import { calculatePediatricBloodVolume, lbToKg } from './calculation';
import type {
  PediatricBloodVolumeFieldErrors,
  PediatricBloodVolumeInput,
  PediatricBloodVolumeResult,
} from './types';

export interface PediatricBloodVolumeValidation {
  errors: PediatricBloodVolumeFieldErrors;
  result: PediatricBloodVolumeResult | null;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return NaN;
  return n;
}

export function validatePediatricBloodVolumeInput(
  input: PediatricBloodVolumeInput,
): PediatricBloodVolumeValidation {
  const errors: PediatricBloodVolumeFieldErrors = {};
  const weight = parsePositive(input.weightRaw);

  if (input.weightRaw.trim() === '') return { errors: {}, result: null };

  if (weight === null || Number.isNaN(weight)) {
    return {
      errors: { weightRaw: 'Enter a positive weight.' },
      result: null,
    };
  }

  const weightKg =
    input.weightUnit === 'lb' ? lbToKg(weight) : weight;
  if (weightKg > 200) {
    return {
      errors: { weightRaw: 'Weight is outside a plausible pediatric range.' },
      result: null,
    };
  }

  return {
    errors,
    result: calculatePediatricBloodVolume(weightKg, input.ageGroup),
  };
}

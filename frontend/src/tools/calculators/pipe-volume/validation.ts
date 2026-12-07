import { calculatePipeVolume } from './calculation';
import type {
  PipeVolumeFieldErrors,
  PipeVolumeInput,
  PipeVolumeResult,
} from './types';

export interface PipeVolumeValidation {
  isValid: boolean;
  errors: PipeVolumeFieldErrors;
  result: PipeVolumeResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validatePipeVolumeInput(
  input: PipeVolumeInput,
): PipeVolumeValidation {
  const d = parseNum(input.innerDiameterCm);
  const L = parseNum(input.lengthCm);
  const dens = parseNum(input.densityKgM3);

  if (d.blank || L.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PipeVolumeFieldErrors = {};
  if (d.invalid || d.value === null || !(d.value > 0)) {
    errors.innerDiameterCm = 'Enter a positive inner diameter.';
  }
  if (L.invalid || L.value === null || !(L.value > 0)) {
    errors.lengthCm = 'Enter a positive length.';
  }
  let densityKgM3 = 997;
  if (!dens.blank) {
    if (dens.invalid || dens.value === null || !(dens.value > 0)) {
      errors.densityKgM3 = 'Enter a positive density.';
    } else densityKgM3 = dens.value;
  } else {
    errors.densityKgM3 = 'Enter liquid density (water default 997).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePipeVolume({
      innerDiameterCm: d.value!,
      lengthCm: L.value!,
      densityKgM3,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error ? err.message : 'Could not calculate pipe volume.',
      },
      result: null,
    };
  }
}

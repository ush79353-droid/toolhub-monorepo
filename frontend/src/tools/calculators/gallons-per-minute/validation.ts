import { calculateGallonsPerMinute } from './calculation';
import type {
  GallonsPerMinuteFieldErrors,
  GallonsPerMinuteInput,
  GallonsPerMinuteResult,
} from './types';

export interface GallonsPerMinuteValidation {
  isValid: boolean;
  errors: GallonsPerMinuteFieldErrors;
  result: GallonsPerMinuteResult | null;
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

export function validateGallonsPerMinuteInput(
  input: GallonsPerMinuteInput,
): GallonsPerMinuteValidation {
  const v = parseNum(input.volumeGal);
  const t = parseNum(input.timeSec);
  const q = parseNum(input.flowGpm);
  if (Number(!v.blank) + Number(!t.blank) + Number(!q.blank) < 2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GallonsPerMinuteFieldErrors = {};
  let volumeGal: number | undefined;
  let timeSec: number | undefined;
  let flowGpm: number | undefined;

  if (!v.blank) {
    if (v.invalid || v.value === null || !(v.value > 0)) {
      errors.volumeGal = 'Enter a positive US gallon volume.';
    } else volumeGal = v.value;
  }
  if (!t.blank) {
    if (t.invalid || t.value === null || !(t.value > 0)) {
      errors.timeSec = 'Enter a positive time in seconds.';
    } else timeSec = t.value;
  }
  if (!q.blank) {
    if (q.invalid || q.value === null || !(q.value > 0)) {
      errors.flowGpm = 'Enter a positive US gal/min flow.';
    } else flowGpm = q.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGallonsPerMinute({ volumeGal, timeSec, flowGpm });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate gallons/min.',
      },
      result: null,
    };
  }
}

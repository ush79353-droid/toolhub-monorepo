import { calculateAngleCut, type AngleCutDims } from './calculation';
import type {
  AngleCutFieldErrors,
  AngleCutInput,
  AngleCutResult,
} from './types';

export interface AngleCutValidation {
  isValid: boolean;
  errors: AngleCutFieldErrors;
  result: AngleCutResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

const DIM_FIELDS = [
  ['outerACm', 'A'],
  ['innerACm', 'a'],
  ['kneeAgCm', 'ag'],
  ['outerBCm', 'B'],
  ['innerBCm', 'b'],
  ['kneeBpCm', 'bp'],
] as const;

export function validateAngleCutInput(
  input: AngleCutInput,
): AngleCutValidation {
  const anyDim = DIM_FIELDS.some(([k]) => input[k].trim() !== '');
  if (input.thicknessCm.trim() === '' && !anyDim) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AngleCutFieldErrors = {};
  const tParsed = parseNum(input.thicknessCm);
  let t: number | null = null;
  if (tParsed.blank || tParsed.invalid || tParsed.value === null || !(tParsed.value > 0)) {
    errors.thicknessCm = 'Enter a positive plank thickness.';
  } else {
    t = tParsed.value;
  }

  const dims: AngleCutDims = {};
  const providedKeys: string[] = [];

  for (const [field, key] of DIM_FIELDS) {
    const parsed = parseNum(input[field]);
    if (parsed.blank) continue;
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[field] = 'Enter a positive length.';
      continue;
    }
    dims[key] = parsed.value;
    providedKeys.push(key);
  }

  if (providedKeys.length > 0 && providedKeys.length !== 3) {
    errors.form = 'Enter exactly three bracing dimensions (leave the other three blank).';
  }

  if (Object.keys(errors).length > 0 || t === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAngleCut({
      thicknessCm: t,
      dims,
      providedKeys,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not solve angle cut.',
      },
      result: null,
    };
  }
}

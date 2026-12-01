import {
  calculatePediatricGfr,
  creatinineToMgDl,
  inchesToCm,
} from './calculation';
import type {
  PediatricGfrFieldErrors,
  PediatricGfrInput,
  PediatricGfrResult,
} from './types';

export interface PediatricGfrValidation {
  errors: PediatricGfrFieldErrors;
  result: PediatricGfrResult | null;
}

function parseOptionalPositive(raw: string): number | null | typeof NaN {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return NaN;
  return n;
}

export function validatePediatricGfrInput(
  input: PediatricGfrInput,
): PediatricGfrValidation {
  const errors: PediatricGfrFieldErrors = {};
  const height = parseOptionalPositive(input.heightRaw);
  const cr = parseOptionalPositive(input.creatinineRaw);
  const cys = parseOptionalPositive(input.cystatinRaw);
  const bun = parseOptionalPositive(input.bunRaw);

  const allBlank =
    input.heightRaw.trim() === '' &&
    input.creatinineRaw.trim() === '' &&
    input.cystatinRaw.trim() === '' &&
    input.bunRaw.trim() === '';
  if (allBlank) return { errors: {}, result: null };

  if (height !== null && Number.isNaN(height))
    errors.heightRaw = 'Height must be a positive number.';
  if (cr !== null && Number.isNaN(cr))
    errors.creatinineRaw = 'Creatinine must be a positive number.';
  if (cys !== null && Number.isNaN(cys))
    errors.cystatinRaw = 'Cystatin C must be a positive number.';
  if (bun !== null && Number.isNaN(bun))
    errors.bunRaw = 'BUN must be a positive number.';

  if (Object.keys(errors).length > 0) return { errors, result: null };

  const heightCm =
    height == null
      ? null
      : input.heightUnit === 'in'
        ? inchesToCm(height)
        : height;
  const scrMgDl =
    cr == null ? null : creatinineToMgDl(cr, input.creatinineUnit);

  const result = calculatePediatricGfr({
    sex: input.sex,
    heightCm,
    scrMgDl,
    cystatinMgL: cys,
    bunMgDl: bun,
  });

  if (
    !result.bedside.available &&
    !result.cystatinOnly.available &&
    !result.combined.available
  ) {
    return { errors: {}, result: null };
  }

  return { errors: {}, result };
}

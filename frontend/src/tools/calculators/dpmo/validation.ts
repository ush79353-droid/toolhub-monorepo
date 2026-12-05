import { generateDpmoResult } from './calculation';
import type {
  DpmoFieldErrors,
  DpmoInput,
  DpmoResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  errors: DpmoFieldErrors,
  key: keyof DpmoFieldErrors,
  opts?: { allowZero?: boolean; integer?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.integer && !Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts?.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateDpmo(input: DpmoInput): {
  errors: DpmoFieldErrors;
  result: DpmoResult | null;
} {
  const errors: DpmoFieldErrors = {};

  const defects = parseNum(input.defects, 'number of defects', errors, 'defects', {
    allowZero: true,
    integer: true,
    max: 1e15,
  });
  const units = parseNum(input.units, 'number of units', errors, 'units', {
    integer: true,
    max: 1e15,
  });
  const opportunitiesPerUnit = parseNum(
    input.opportunitiesPerUnit,
    'defect opportunities per unit',
    errors,
    'opportunitiesPerUnit',
    { max: 1e12 }
  );

  if (
    defects != null &&
    units != null &&
    opportunitiesPerUnit != null
  ) {
    const total = units * opportunitiesPerUnit;
    if (defects > total + 1e-9) {
      errors.defects =
        'Defects cannot exceed total opportunities (units × opportunities per unit) under the standard DPMO definition.';
    }
  }

  if (
    defects == null ||
    units == null ||
    opportunitiesPerUnit == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateDpmoResult({
      defects,
      units,
      opportunitiesPerUnit,
    }),
  };
}

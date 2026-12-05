import { generateReorderPointResult } from './calculation';
import type {
  ReorderPointInput,
  ReorderPointResult,
  RopFieldErrors,
} from './types';

function parseNum(
  raw: string,
  label: string,
  errors: RopFieldErrors,
  key: keyof RopFieldErrors,
  opts: { allowZero: boolean; max?: number }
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
  if (opts.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateReorderPoint(input: ReorderPointInput): {
  errors: RopFieldErrors;
  result: ReorderPointResult | null;
} {
  const errors: RopFieldErrors = {};

  const basicStockDays = parseNum(
    input.basicStockDays,
    'basic stock',
    errors,
    'basicStockDays',
    { allowZero: true, max: 1e6 }
  );
  const safetyStockDays = parseNum(
    input.safetyStockDays,
    'safety stock',
    errors,
    'safetyStockDays',
    { allowZero: true, max: 1e6 }
  );
  const leadTimeDays = parseNum(
    input.leadTimeDays,
    'lead time',
    errors,
    'leadTimeDays',
    { allowZero: true, max: 1e6 }
  );
  const unitSalesPerDay = parseNum(
    input.unitSalesPerDay,
    'unit sales',
    errors,
    'unitSalesPerDay',
    { allowZero: false, max: 1e12 }
  );

  if (
    basicStockDays == null ||
    safetyStockDays == null ||
    leadTimeDays == null ||
    unitSalesPerDay == null
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateReorderPointResult({
      basicStockDays,
      safetyStockDays,
      leadTimeDays,
      unitSalesPerDay,
    }),
  };
}

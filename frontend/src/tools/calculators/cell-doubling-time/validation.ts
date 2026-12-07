import { calculateCellDoublingTime } from './calculation';
import type {
  CellDoublingTimeFieldErrors,
  CellDoublingTimeInput,
  CellDoublingTimeResult,
} from './types';

export interface CellDoublingTimeValidation {
  isValid: boolean;
  errors: CellDoublingTimeFieldErrors;
  result: CellDoublingTimeResult | null;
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

export function validateCellDoublingTimeInput(
  input: CellDoublingTimeInput,
): CellDoublingTimeValidation {
  const n0 = parseNum(input.n0);
  const nt = parseNum(input.nt);
  const time = parseNum(input.timeHours);
  const rate = parseNum(input.growthRate);
  const td = parseNum(input.doublingHours);

  const provided = [n0, nt, time, rate, td].filter((p) => !p.blank).length;
  if (provided < 3) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CellDoublingTimeFieldErrors = {};
  const checkPos = (
    parsed: ReturnType<typeof parseNum>,
    key: keyof CellDoublingTimeInput,
    label: string,
  ) => {
    if (parsed.blank) return;
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
    }
  };
  checkPos(n0, 'n0', 'initial reference');
  checkPos(nt, 'nt', 'final reference');
  checkPos(time, 'timeHours', 'time duration');
  checkPos(td, 'doublingHours', 'doubling time');
  if (
    !rate.blank &&
    (rate.invalid || rate.value === null || !Number.isFinite(rate.value))
  ) {
    errors.growthRate = 'Enter a finite growth rate.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCellDoublingTime({
      n0: n0.blank ? null : n0.value,
      nt: nt.blank ? null : nt.value,
      timeHours: time.blank ? null : time.value,
      growthRate: rate.blank ? null : rate.value,
      doublingHours: td.blank ? null : td.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}

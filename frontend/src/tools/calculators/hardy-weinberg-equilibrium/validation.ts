import { calculateHardyWeinberg } from './calculation';
import type {
  HardyWeinbergFieldErrors,
  HardyWeinbergInput,
  HardyWeinbergResult,
} from './types';

export interface HardyWeinbergValidation {
  isValid: boolean;
  errors: HardyWeinbergFieldErrors;
  result: HardyWeinbergResult | null;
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

export function validateHardyWeinbergInput(
  input: HardyWeinbergInput,
): HardyWeinbergValidation {
  if (input.mode === 'carrier') {
    const n = parseNum(input.diseaseOneInN);
    if (n.blank) return { isValid: false, errors: {}, result: null };
    if (n.invalid || n.value === null || !(n.value > 1)) {
      return {
        isValid: false,
        errors: { diseaseOneInN: 'Enter N > 1 for disease “1 in N”.' },
        result: null,
      };
    }
    try {
      const result = calculateHardyWeinberg({
        mode: 'carrier',
        alleleCount: 2,
        frequencies: [],
        diseaseOneInN: n.value,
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

  const keys = (['p', 'q', 'r', 's', 't'] as const).slice(0, input.alleleCount);
  const parsed = keys.map((k) => parseNum(input[k]));
  if (parsed.every((x) => x.blank)) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: HardyWeinbergFieldErrors = {};
  const frequencies: number[] = [];
  keys.forEach((k, i) => {
    const x = parsed[i];
    if (x.blank || x.invalid || x.value === null) {
      errors[k] = `Enter frequency ${k}.`;
    } else if (x.value < 0 || x.value > 1) {
      errors[k] = `${k} must be between 0 and 1.`;
    } else {
      frequencies.push(x.value);
    }
  });
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateHardyWeinberg({
      mode: 'genotypes',
      alleleCount: input.alleleCount,
      frequencies,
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

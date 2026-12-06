import { calculateFenceStain } from './calculation';
import type {
  FenceStainFieldErrors,
  FenceStainInput,
  FenceStainResult,
} from './types';

export interface FenceStainValidation {
  isValid: boolean;
  errors: FenceStainFieldErrors;
  result: FenceStainResult | null;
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

export function validateFenceStainInput(
  input: FenceStainInput,
): FenceStainValidation {
  if (parseNum(input.lengthM).blank && parseNum(input.heightM).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FenceStainFieldErrors = {};
  const requirePos = (
    key: keyof FenceStainInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const length = requirePos('lengthM', parseNum(input.lengthM), 'fence length');
  const height = requirePos('heightM', parseNum(input.heightM), 'fence height');
  const coverage = requirePos(
    'coverageM2PerL',
    parseNum(input.coverageM2PerL),
    'coverage',
  );

  const price = parseNum(input.pricePerL);
  let pricePerL: number | null = null;
  if (!price.blank) {
    if (price.invalid || price.value === null || price.value < 0) {
      errors.pricePerL = 'Enter a non-negative price.';
    } else {
      pricePerL = price.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFenceStain({
      fenceType: input.fenceType,
      lengthM: length!,
      heightM: height!,
      sides: input.sides,
      finish: input.finish,
      coverageM2PerL: coverage!,
      pricePerL,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate stain.',
      },
      result: null,
    };
  }
}

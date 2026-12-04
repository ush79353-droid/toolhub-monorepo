import {
  calculateDasiFromInput,
  DASI_ITEMS,
  DASI_WEIGHTS,
  yesPoints,
} from './calculation';
import type { DasiFieldErrors, DasiInput, DasiResult } from './types';

export interface DasiValidation {
  isValid: boolean;
  errors: DasiFieldErrors;
  result: DasiResult | null;
  answeredCount: number;
}

export function validateDasiInput(input: DasiInput): DasiValidation {
  let answeredCount = 0;
  for (const key of DASI_ITEMS) {
    const pts = yesPoints(input[key], DASI_WEIGHTS[key]);
    if (pts !== null) answeredCount += 1;
  }

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }
  if (answeredCount < DASI_ITEMS.length) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateDasiFromInput(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer Yes or No for all 12 activities.' },
      result: null,
      answeredCount,
    };
  }
  return { isValid: true, errors: {}, result, answeredCount };
}

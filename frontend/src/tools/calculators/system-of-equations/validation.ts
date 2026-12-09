import { buildSystemResult, parseNumber } from './calculation';
import {
  coeffCount,
  createBlankInput,
  createDefaultInput,
  type SoeFieldErrors,
  type SystemOfEquationsInput,
  type SystemOfEquationsResult,
} from './types';

export function evaluateSystemOfEquations(input: SystemOfEquationsInput): {
  errors: SoeFieldErrors;
  result: SystemOfEquationsResult | null;
  incomplete: boolean;
} {
  const n = coeffCount(input.size);
  const coeffs = input.coeffs.slice(0, n);
  while (coeffs.length < n) coeffs.push('');

  let anyEmpty = false;
  const nums: number[] = [];
  for (let i = 0; i < n; i++) {
    const raw = coeffs[i] ?? '';
    if (!raw.trim()) {
      anyEmpty = true;
      continue;
    }
    const v = parseNumber(raw);
    if (v == null) {
      return {
        errors: { coeffs: 'Please enter valid numerical coefficients.' },
        result: null,
        incomplete: true,
      };
    }
    nums.push(v);
  }

  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  return {
    errors: {},
    result: buildSystemResult(
      input.size,
      nums,
      input.method,
      input.precision,
    ),
    incomplete: false,
  };
}

export function resetSystemOfEquationsCalculator(): SystemOfEquationsInput {
  return createDefaultInput();
}

export function clearSystemOfEquationsCalculator(): SystemOfEquationsInput {
  return createBlankInput();
}

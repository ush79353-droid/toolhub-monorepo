import { calculateMutationRate } from './calculation';
import type {
  MutationRateFieldErrors,
  MutationRateInput,
  MutationRateResult,
} from './types';

export interface MutationRateValidation {
  isValid: boolean;
  errors: MutationRateFieldErrors;
  result: MutationRateResult | null;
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

export function validateMutationRateInput(
  input: MutationRateInput,
): MutationRateValidation {
  const errors: MutationRateFieldErrors = {};

  const pack = {
    mutantOffsprings: 0,
    totalOffsprings: 0,
    mutants: 0,
    generations: 0,
    sequenceSize: 0,
    zeroMutants: 0,
    totalCells: 0,
  };

  if (input.method === 'phenotypic') {
    const x = parseNum(input.mutantOffsprings);
    const n = parseNum(input.totalOffsprings);
    if (x.blank && n.blank) return { isValid: false, errors: {}, result: null };
    if (x.blank || x.invalid || x.value === null || x.value < 0) {
      errors.mutantOffsprings = 'Enter non-negative mutant offspring.';
    }
    if (n.blank || n.invalid || n.value === null || !(n.value > 0)) {
      errors.totalOffsprings = 'Enter positive total offspring.';
    }
    if (Object.keys(errors).length) return { isValid: false, errors, result: null };
    pack.mutantOffsprings = x.value!;
    pack.totalOffsprings = n.value!;
  } else if (input.method === 'genomic') {
    const m = parseNum(input.mutants);
    const g = parseNum(input.generations);
    const s = parseNum(input.sequenceSize);
    if (m.blank && g.blank && s.blank) {
      return { isValid: false, errors: {}, result: null };
    }
    if (m.blank || m.invalid || m.value === null || m.value < 0) {
      errors.mutants = 'Enter non-negative mutant count.';
    }
    if (g.blank || g.invalid || g.value === null || !(g.value > 0)) {
      errors.generations = 'Enter positive generations.';
    }
    if (s.blank || s.invalid || s.value === null || !(s.value > 0)) {
      errors.sequenceSize = 'Enter positive sequence size (sites).';
    }
    if (Object.keys(errors).length) return { isValid: false, errors, result: null };
    pack.mutants = m.value!;
    pack.generations = g.value!;
    pack.sequenceSize = s.value!;
  } else {
    const p0 = parseNum(input.zeroMutants);
    const n = parseNum(input.totalCells);
    if (p0.blank && n.blank) return { isValid: false, errors: {}, result: null };
    if (
      p0.blank ||
      p0.invalid ||
      p0.value === null ||
      !(p0.value > 0) ||
      p0.value > 1
    ) {
      errors.zeroMutants = 'Enter P0 in (0, 1].';
    }
    if (n.blank || n.invalid || n.value === null || !(n.value > 0)) {
      errors.totalCells = 'Enter positive total cells N.';
    }
    if (Object.keys(errors).length) return { isValid: false, errors, result: null };
    pack.zeroMutants = p0.value!;
    pack.totalCells = n.value!;
  }

  try {
    const result = calculateMutationRate({ method: input.method, ...pack });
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

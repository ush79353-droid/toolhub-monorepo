import { calculateDnaCopyNumber } from './calculation';
import { BASE_WEIGHTS } from './types';
import type {
  DnaCopyNumberFieldErrors,
  DnaCopyNumberInput,
  DnaCopyNumberResult,
} from './types';

export interface DnaCopyNumberValidation {
  isValid: boolean;
  errors: DnaCopyNumberFieldErrors;
  result: DnaCopyNumberResult | null;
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

export function validateDnaCopyNumberInput(
  input: DnaCopyNumberInput,
): DnaCopyNumberValidation {
  const c = parseNum(input.concentrationNgPerUl);
  const l = parseNum(input.templateLengthBp);
  const e = parseNum(input.resultExponent);
  const cy = parseNum(input.pcrCycles);

  if (c.blank || l.blank || e.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DnaCopyNumberFieldErrors = {};
  if (c.invalid || c.value === null || !(c.value > 0)) {
    errors.concentrationNgPerUl = 'Enter a positive concentration (ng/µL).';
  }
  if (l.invalid || l.value === null || !(l.value > 0)) {
    errors.templateLengthBp = 'Enter a positive template length (bp).';
  }
  if (e.invalid || e.value === null || e.value < 0) {
    errors.resultExponent = 'Enter a non-negative exponent.';
  }
  if (input.showPcr && !cy.blank) {
    if (cy.invalid || cy.value === null || cy.value < 0) {
      errors.pcrCycles = 'Enter a non-negative cycle count.';
    }
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDnaCopyNumber({
      concentrationNgPerUl: c.value!,
      templateLengthBp: l.value!,
      baseWeightDa: BASE_WEIGHTS[input.baseWeight],
      resultExponent: e.value!,
      pcrCycles:
        input.showPcr && !cy.blank && cy.value != null ? cy.value : null,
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

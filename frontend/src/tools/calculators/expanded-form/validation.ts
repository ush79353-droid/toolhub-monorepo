import {
  buildExpandedFormResult,
  parseNumberInput,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ExFieldErrors,
  type ExpandedFormInput,
  type ExpandedFormResult,
} from './types';

export function evaluateExpandedForm(input: ExpandedFormInput): {
  errors: ExFieldErrors;
  result: ExpandedFormResult | null;
  incomplete: boolean;
} {
  if (!input.n.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const parsed = parseNumberInput(input.n, input.kind);
  if (!parsed.ok) {
    if (parsed.reason === 'empty') {
      return { errors: {}, result: null, incomplete: true };
    }
    if (parsed.reason === 'decimal_not_allowed') {
      return {
        errors: {
          n: 'Whole-number mode does not allow a decimal point. Switch to Decimal number.',
          form: 'Whole-number mode does not allow decimals.',
        },
        result: null,
        incomplete: false,
      };
    }
    if (parsed.reason === 'too_large') {
      return {
        errors: {
          n: 'Number has too many digits for this calculator.',
          form: 'Number has too many digits for this calculator.',
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {
        n: 'Enter a valid number (optional leading −, digits, one decimal point).',
        form: 'Enter a valid number.',
      },
      result: null,
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildExpandedFormResult(parsed, input.kind),
    incomplete: false,
  };
}

export function resetExpandedFormCalculator(): ExpandedFormInput {
  return createDefaultInput();
}

export function clearExpandedFormCalculator(): ExpandedFormInput {
  return createBlankInput();
}

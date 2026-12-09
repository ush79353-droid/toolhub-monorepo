import {
  buildCompareOrEquivalent,
  buildSolveResult,
  parseNumber,
  unknownForMode,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type XmFieldErrors,
  type XmInput,
  type XmResult,
  type XmUnknown,
} from './types';

function empty(raw: string): boolean {
  return !raw.trim();
}

export function evaluateXm(input: XmInput): {
  errors: XmFieldErrors;
  result: XmResult | null;
  incomplete: boolean;
} {
  const mode = input.mode;
  const isSolve =
    mode === 'solveA' ||
    mode === 'solveB' ||
    mode === 'solveC' ||
    mode === 'solveD';

  if (isSolve) {
    const unknown = unknownForMode(mode)!;
    const fields: Record<XmUnknown, string> = {
      A: input.a,
      B: input.b,
      C: input.c,
      D: input.d,
    };

    // Known fields must be filled; unknown may be empty
    const knownKeys = (['A', 'B', 'C', 'D'] as XmUnknown[]).filter(
      (k) => k !== unknown,
    );
    if (knownKeys.some((k) => empty(fields[k]))) {
      return { errors: {}, result: null, incomplete: true };
    }

    const errors: XmFieldErrors = {};
    const parsed: Partial<Record<'a' | 'b' | 'c' | 'd', number>> = {};
    const map: Record<XmUnknown, 'a' | 'b' | 'c' | 'd'> = {
      A: 'a',
      B: 'b',
      C: 'c',
      D: 'd',
    };

    for (const k of knownKeys) {
      const key = map[k];
      const n = parseNumber(fields[k]);
      if (n == null) {
        errors[key] = 'Please enter valid numerical values.';
      } else {
        parsed[key] = n;
      }
    }

    if (Object.keys(errors).length) {
      return {
        errors: { ...errors, form: 'Please enter valid numerical values.' },
        result: null,
        incomplete: false,
      };
    }

    // Denominator checks on known denominators
    if (unknown !== 'B' && parsed.b === 0) {
      return {
        errors: { b: 'Denominator cannot be zero.', form: 'Denominator cannot be zero.' },
        result: null,
        incomplete: false,
      };
    }
    if (unknown !== 'D' && parsed.d === 0) {
      return {
        errors: { d: 'Denominator cannot be zero.', form: 'Denominator cannot be zero.' },
        result: null,
        incomplete: false,
      };
    }

    // Divisor zero when solving
    if (unknown === 'A' && parsed.d === 0) {
      return {
        errors: { form: 'No unique solution exists for the given proportion.' },
        result: null,
        incomplete: false,
      };
    }
    if (unknown === 'B' && parsed.c === 0) {
      return {
        errors: { form: 'No unique solution exists for the given proportion.' },
        result: null,
        incomplete: false,
      };
    }
    if (unknown === 'C' && parsed.b === 0) {
      return {
        errors: { form: 'No unique solution exists for the given proportion.' },
        result: null,
        incomplete: false,
      };
    }
    if (unknown === 'D' && parsed.a === 0) {
      return {
        errors: { form: 'No unique solution exists for the given proportion.' },
        result: null,
        incomplete: false,
      };
    }

    const result = buildSolveResult(mode, unknown, parsed);
    if (!result) {
      return {
        errors: { form: 'No unique solution exists for the given proportion.' },
        result: null,
        incomplete: false,
      };
    }
    if (result.b === 0 || result.d === 0) {
      return {
        errors: { form: 'Denominator cannot be zero.' },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  // compare / equivalent — all four required
  if (
    empty(input.a) ||
    empty(input.b) ||
    empty(input.c) ||
    empty(input.d)
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  const c = parseNumber(input.c);
  const d = parseNumber(input.d);
  const errors: XmFieldErrors = {};
  if (a == null) errors.a = 'Please enter valid numerical values.';
  if (b == null) errors.b = 'Please enter valid numerical values.';
  if (c == null) errors.c = 'Please enter valid numerical values.';
  if (d == null) errors.d = 'Please enter valid numerical values.';
  if (a == null || b == null || c == null || d == null) {
    return {
      errors: { ...errors, form: 'Please enter valid numerical values.' },
      result: null,
      incomplete: false,
    };
  }
  if (b === 0 || d === 0) {
    return {
      errors: {
        ...(b === 0 ? { b: 'Denominator cannot be zero.' } : {}),
        ...(d === 0 ? { d: 'Denominator cannot be zero.' } : {}),
        form: 'Denominator cannot be zero.',
      },
      result: null,
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildCompareOrEquivalent(mode, a, b, c, d),
    incomplete: false,
  };
}

export function resetXmCalculator(): XmInput {
  return createDefaultInput();
}

export function clearXmCalculator(): XmInput {
  return createBlankInput();
}

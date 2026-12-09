import {
  buildCrtResult,
  parseInteger,
  parsePositiveModulus,
  type ParsedCongruence,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  MAX_CONGRUENCES,
  MIN_CONGRUENCES,
  type CrtFieldErrors,
  type CrtInput,
  type CrtResult,
} from './types';

export function evaluateCrt(input: CrtInput): {
  errors: CrtFieldErrors;
  result: CrtResult | null;
  incomplete: boolean;
} {
  const countRaw = input.count.trim();
  const count = Number(countRaw);
  if (
    !Number.isInteger(count) ||
    count < MIN_CONGRUENCES ||
    count > MAX_CONGRUENCES
  ) {
    return {
      errors: {
        count: `Select between ${MIN_CONGRUENCES} and ${MAX_CONGRUENCES} congruences.`,
      },
      result: null,
      incomplete: false,
    };
  }

  const rows = input.rows.slice(0, count);
  const anyEmpty = rows.some(
    (r) => !r.remainder.trim() || !r.modulus.trim(),
  );
  if (anyEmpty) {
    return {
      errors: {},
      result: null,
      incomplete: true,
    };
  }

  const parsed: ParsedCongruence[] = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]!;
    const a = parseInteger(row.remainder);
    if (a == null) {
      return {
        errors: {
          rows: `Remainder a${i + 1} must be a valid integer.`,
          form: 'Please enter all required remainder and modulus values.',
        },
        result: null,
        incomplete: false,
      };
    }
    const m = parsePositiveModulus(row.modulus);
    if (m == null) {
      return {
        errors: {
          rows: `Modulus m${i + 1} must be a positive integer greater than zero.`,
          form: 'Modulus must be a positive integer greater than zero.',
        },
        result: null,
        incomplete: false,
      };
    }
    parsed.push({ a, m });
  }

  return {
    errors: {},
    result: buildCrtResult(parsed),
    incomplete: false,
  };
}

export function resetCrtCalculator(): CrtInput {
  return createDefaultInput();
}

export function clearCrtCalculator(): CrtInput {
  return createBlankInput();
}

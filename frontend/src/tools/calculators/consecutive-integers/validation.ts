import {
  buildCountRangeResult,
  buildFromSumResult,
  buildGenerateResult,
  isEven,
  isOdd,
  parseInteger,
  parsePositiveCount,
  resolveKind,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type CiFieldErrors,
  type CiInput,
  type CiResult,
} from './types';

export function evaluateCi(input: CiInput): {
  errors: CiFieldErrors;
  result: CiResult | null;
  incomplete: boolean;
} {
  const mode = input.mode;
  const kind = resolveKind(mode, input.fromSumKind);

  if (mode === 'fromSum') {
    if (!input.sum.trim() || !input.count.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const S = parseInteger(input.sum);
    const k = parsePositiveCount(input.count);
    const errors: CiFieldErrors = {};
    if (S == null) errors.sum = 'Please enter a valid integer.';
    if (k == null) errors.count = 'Please enter a positive whole number.';
    if (S == null || k == null) {
      return {
        errors: {
          ...errors,
          form: 'Please enter all required values.',
        },
        result: null,
        incomplete: false,
      };
    }
    const built = buildFromSumResult(mode, kind, S, k);
    // CiResult also has optional noSolution — narrow on `message` (error-only field).
    if ('message' in built) {
      return {
        errors: {},
        result: {
          mode,
          kind,
          start: 0,
          end: 0,
          count: k,
          commonDifference: kind === 'integer' ? 1 : 2,
          sequence: [],
          sum: S,
          average: 0,
          formattedSequence: '',
          primaryResult: built.message,
          steps: [
            `Sum S = ${S}, terms k = ${k}`,
            built.message,
          ],
          secondaryLines: ['System: no valid integer sequence'],
          explanation: built.message,
          noSolution: true,
        },
        incomplete: false,
      };
    }
    return { errors: {}, result: built, incomplete: false };
  }

  if (mode === 'countRange') {
    if (!input.start.trim() || !input.end.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const a = parseInteger(input.start);
    const l = parseInteger(input.end);
    const errors: CiFieldErrors = {};
    if (a == null) errors.start = 'Please enter a valid integer.';
    if (l == null) errors.end = 'Please enter a valid integer.';
    if (a == null || l == null) {
      return {
        errors: { ...errors, form: 'Please enter all required values.' },
        result: null,
        incomplete: false,
      };
    }
    if (l < a) {
      return {
        errors: {
          end: 'Ending integer must not be smaller than the starting integer.',
          form: 'Ending integer must not be smaller than the starting integer.',
        },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {},
      result: buildCountRangeResult(mode, a, l),
      incomplete: false,
    };
  }

  // consecutive / even / odd / sum — start + count
  if (!input.start.trim() || !input.count.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }

  const start = parseInteger(input.start);
  const count = parsePositiveCount(input.count);
  const errors: CiFieldErrors = {};
  if (start == null) errors.start = 'Please enter a valid integer.';
  if (count == null) errors.count = 'Please enter a positive whole number.';

  if (start == null || count == null) {
    return {
      errors: { ...errors, form: 'Please enter all required values.' },
      result: null,
      incomplete: false,
    };
  }

  if ((mode === 'even' || kind === 'even') && !isEven(start)) {
    return {
      errors: {
        start: 'Please enter an even integer.',
        form: 'Please enter an even integer.',
      },
      result: null,
      incomplete: false,
    };
  }

  if ((mode === 'odd' || kind === 'odd') && !isOdd(start)) {
    return {
      errors: {
        start: 'Please enter an odd integer.',
        form: 'Please enter an odd integer.',
      },
      result: null,
      incomplete: false,
    };
  }

  const genKind =
    mode === 'even' ? 'even' : mode === 'odd' ? 'odd' : 'integer';

  return {
    errors: {},
    result: buildGenerateResult(mode, genKind, start, count),
    incomplete: false,
  };
}

export function resetCiCalculator(): CiInput {
  return createDefaultInput();
}

export function clearCiCalculator(): CiInput {
  return createBlankInput();
}

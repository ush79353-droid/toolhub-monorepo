import {
  buildSolvedLinearResult,
  expandLinear,
  expandSimple,
  formatNum,
  parseNumber,
  snap,
  solveLinearUnknown,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type SobFieldErrors,
  type SquareOfBinomialInput,
  type SquareOfBinomialResult,
} from './types';

function parseOptional(
  raw: string,
  field: keyof SobFieldErrors,
  errors: SobFieldErrors,
  label: string,
): number | null {
  if (!raw.trim()) return null;
  const n = parseNumber(raw);
  if (n == null) errors[field] = `Enter a valid ${label}.`;
  return n;
}

export function evaluateSquareOfBinomial(input: SquareOfBinomialInput): {
  errors: SobFieldErrors;
  result: SquareOfBinomialResult | null;
  incomplete: boolean;
} {
  const errors: SobFieldErrors = {};

  if (input.mode === 'simple') {
    if (input.solveUnknown) {
      const knownRaw =
        input.solveTarget === 'b' ? input.a.trim() : input.b.trim();
      if (
        !knownRaw &&
        !input.middleM.trim() &&
        !input.constantC.trim()
      ) {
        return { errors: {}, result: null, incomplete: true };
      }
      const known = parseNumber(knownRaw);
      if (!knownRaw || known == null) {
        return {
          errors: {
            [input.solveTarget === 'b' ? 'a' : 'b']:
              `Enter the known ${input.solveTarget === 'b' ? 'a' : 'b'}.`,
          },
          result: null,
          incomplete: false,
        };
      }
      const middleM = parseOptional(
        input.middleM,
        'middleM',
        errors,
        'middle coefficient',
      );
      const constantC = parseOptional(
        input.constantC,
        'constantC',
        errors,
        'square result',
      );
      if (Object.keys(errors).length) {
        return { errors, result: null, incomplete: false };
      }
      if (middleM == null && constantC == null) {
        return {
          errors: {
            form: 'Provide m = ±2ab and/or the numeric square result to solve for the unknown.',
          },
          result: null,
          incomplete: false,
        };
      }

      const sign = input.form === 'diff' ? -1 : 1;
      let solved: number[] = [];

      if (middleM != null) {
        solved = [snap(middleM / (sign * 2 * known))];
      } else {
        // a² ± 2ab + b² = N with known one side
        const N = constantC!;
        const Bcoef = sign * 2 * known;
        const Ccoef = known * known - N;
        const disc = Bcoef * Bcoef - 4 * Ccoef;
        if (disc < -1e-10) {
          return {
            errors: {
              constantC: 'No real solution for this square result.',
            },
            result: null,
            incomplete: false,
          };
        }
        const s = Math.sqrt(Math.max(0, disc));
        const v1 = snap((-Bcoef + s) / 2);
        const v2 = snap((-Bcoef - s) / 2);
        solved = Math.abs(v1 - v2) < 1e-8 ? [v1] : [v1, v2];
      }

      if (middleM != null && constantC != null) {
        const N = constantC;
        const check = solved.filter((v) => {
          const a = input.solveTarget === 'b' ? known : v;
          const b = input.solveTarget === 'b' ? v : known;
          const sq = snap(a * a + sign * 2 * a * b + b * b);
          return Math.abs(sq - N) < 1e-6;
        });
        if (!check.length) {
          return {
            errors: {
              form: 'Middle coefficient and square result are inconsistent.',
            },
            result: null,
            incomplete: false,
          };
        }
        solved = check;
      }

      const v0 = solved[0]!;
      const aa = input.solveTarget === 'b' ? known : v0;
      const bb = input.solveTarget === 'b' ? v0 : known;
      const result = expandSimple(aa, bb, input.form);
      const label = input.solveTarget;
      return {
        errors: {},
        result: {
          ...result,
          solvedValues: solved.map((v) => `${label} = ${formatNum(v)}`),
          primaryResult: `${result.primaryResult} (${label} solved)`,
          explanation: `Solved ${label}, then ${result.explanation}`,
          steps: [
            `Step 1 — Solved ${label}: ${solved.map(formatNum).join(' or ')}`,
            ...result.steps.map((s) =>
              s.replace(/^Step (\d+)/, (_, n) => `Step ${Number(n) + 1}`),
            ),
          ],
        },
        incomplete: false,
      };
    }

    if (!input.a.trim() || !input.b.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const a = parseNumber(input.a);
    const b = parseNumber(input.b);
    if (a == null) errors.a = 'Enter a valid first term a.';
    if (b == null) errors.b = 'Enter a valid second term b.';
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: false };
    }
    return {
      errors: {},
      result: expandSimple(a!, b!, input.form),
      incomplete: false,
    };
  }

  // linear (ax + b)²
  if (input.solveUnknown) {
    const aRaw = input.a.trim();
    const bRaw = input.b.trim();
    const a = aRaw ? parseNumber(aRaw) : null;
    const b = bRaw ? parseNumber(bRaw) : null;
    if (aRaw && a == null) errors.a = 'Enter a valid coefficient a.';
    if (bRaw && b == null) errors.b = 'Enter a valid constant b.';
    const middleM = parseOptional(
      input.middleM,
      'middleM',
      errors,
      'middle coefficient m',
    );
    const constantC = parseOptional(
      input.constantC,
      'constantC',
      errors,
      'constant c',
    );
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: false };
    }
    if (
      !aRaw &&
      !bRaw &&
      !input.middleM.trim() &&
      !input.constantC.trim()
    ) {
      return { errors: {}, result: null, incomplete: true };
    }
    if (input.solveTarget === 'b' && a == null) {
      return {
        errors: { a: 'Enter a to solve for b.' },
        result: null,
        incomplete: false,
      };
    }
    if (input.solveTarget === 'a' && b == null) {
      return {
        errors: { b: 'Enter b to solve for a.' },
        result: null,
        incomplete: false,
      };
    }

    const solved = solveLinearUnknown({
      a,
      b,
      middleM,
      constantC,
      target: input.solveTarget,
    });
    if ('error' in solved) {
      return {
        errors: { form: solved.error },
        result: null,
        incomplete: false,
      };
    }
    if (!solved.values.length) {
      return {
        errors: { form: solved.message },
        result: null,
        incomplete: false,
      };
    }
    const aa = input.solveTarget === 'a' ? solved.values[0]! : a!;
    const bb = input.solveTarget === 'b' ? solved.values[0]! : b!;
    return {
      errors: {},
      result: buildSolvedLinearResult(
        aa,
        bb,
        solved.message,
        solved.values.map((v) =>
          `${input.solveTarget} = ${formatNum(v)}`,
        ),
      ),
      incomplete: false,
    };
  }

  if (!input.a.trim() || !input.b.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }
  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  if (a == null) errors.a = 'Enter a valid coefficient a.';
  if (b == null) errors.b = 'Enter a valid constant b.';
  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }
  return {
    errors: {},
    result: expandLinear(a!, b!),
    incomplete: false,
  };
}

export function resetSquareOfBinomialCalculator(): SquareOfBinomialInput {
  return createDefaultInput();
}

export function clearSquareOfBinomialCalculator(): SquareOfBinomialInput {
  return createBlankInput();
}

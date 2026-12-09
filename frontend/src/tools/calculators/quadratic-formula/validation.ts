import {
  buildQuadraticResult,
  convertFactoredToStandard,
  convertVertexToStandard,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type QfFieldErrors,
  type QuadraticFormulaInput,
  type QuadraticFormulaResult,
} from './types';

export function evaluateQuadraticFormula(
  input: QuadraticFormulaInput,
): {
  errors: QfFieldErrors;
  result: QuadraticFormulaResult | null;
  incomplete: boolean;
} {
  const errors: QfFieldErrors = {};
  const precision = Math.min(12, Math.max(1, Math.round(input.precision) || 4));

  if (input.format === 'standard') {
    const aRaw = input.a.trim();
    const bRaw = input.b.trim();
    const cRaw = input.c.trim();
    if (!aRaw && !bRaw && !cRaw) {
      return { errors: {}, result: null, incomplete: true };
    }
    const a = aRaw ? parseNumber(aRaw) : null;
    const b = bRaw ? parseNumber(bRaw) : null;
    const c = cRaw ? parseNumber(cRaw) : null;
    if (!aRaw) errors.a = 'Enter coefficient a.';
    else if (a == null) errors.a = 'Enter a valid number for a.';
    else if (Math.abs(a) < 1e-15) {
      errors.a =
        'The coefficient a cannot be zero because the equation would no longer be quadratic.';
    }
    if (!bRaw) errors.b = 'Enter coefficient b.';
    else if (b == null) errors.b = 'Enter a valid number for b.';
    if (!cRaw) errors.c = 'Enter coefficient c.';
    else if (c == null) errors.c = 'Enter a valid number for c.';
    if (errors.a || errors.b || errors.c) {
      return { errors, result: null, incomplete: true };
    }
    return {
      errors: {},
      result: buildQuadraticResult({
        format: 'standard',
        a: a!,
        b: b!,
        c: c!,
        approximate: input.approximate,
        precision,
      }),
      incomplete: false,
    };
  }

  if (input.format === 'vertex') {
    const aRaw = input.va.trim();
    const hRaw = input.h.trim();
    const kRaw = input.k.trim();
    if (!aRaw && !hRaw && !kRaw) {
      return { errors: {}, result: null, incomplete: true };
    }
    const a = aRaw ? parseNumber(aRaw) : null;
    const h = hRaw ? parseNumber(hRaw) : null;
    const k = kRaw ? parseNumber(kRaw) : null;
    if (!aRaw) errors.va = 'Enter coefficient a.';
    else if (a == null) errors.va = 'Enter a valid number for a.';
    else if (Math.abs(a) < 1e-15) {
      errors.va =
        'The coefficient a cannot be zero because the equation would no longer be quadratic.';
    }
    if (!hRaw) errors.h = 'Enter h.';
    else if (h == null) errors.h = 'Enter a valid number for h.';
    if (!kRaw) errors.k = 'Enter k.';
    else if (k == null) errors.k = 'Enter a valid number for k.';
    if (errors.va || errors.h || errors.k) {
      return { errors, result: null, incomplete: true };
    }
    const { A, B, C } = convertVertexToStandard(a!, h!, k!);
    return {
      errors: {},
      result: buildQuadraticResult({
        format: 'vertex',
        a: A,
        b: B,
        c: C,
        approximate: input.approximate,
        precision,
      }),
      incomplete: false,
    };
  }

  // factored
  const aRaw = input.fa.trim();
  const r1Raw = input.r1.trim();
  const r2Raw = input.r2.trim();
  if (!aRaw && !r1Raw && !r2Raw) {
    return { errors: {}, result: null, incomplete: true };
  }
  const a = aRaw ? parseNumber(aRaw) : null;
  const r1 = r1Raw ? parseNumber(r1Raw) : null;
  const r2 = r2Raw ? parseNumber(r2Raw) : null;
  if (!aRaw) errors.fa = 'Enter coefficient a.';
  else if (a == null) errors.fa = 'Enter a valid number for a.';
  else if (Math.abs(a) < 1e-15) {
    errors.fa =
      'The coefficient a cannot be zero because the equation would no longer be quadratic.';
  }
  if (!r1Raw) errors.r1 = 'Enter r₁.';
  else if (r1 == null) errors.r1 = 'Enter a valid number for r₁.';
  if (!r2Raw) errors.r2 = 'Enter r₂.';
  else if (r2 == null) errors.r2 = 'Enter a valid number for r₂.';
  if (errors.fa || errors.r1 || errors.r2) {
    return { errors, result: null, incomplete: true };
  }
  const { A, B, C } = convertFactoredToStandard(a!, r1!, r2!);
  return {
    errors: {},
    result: buildQuadraticResult({
      format: 'factored',
      a: A,
      b: B,
      c: C,
      approximate: input.approximate,
      precision,
    }),
    incomplete: false,
  };
}

export function resetQuadraticFormulaCalculator(): QuadraticFormulaInput {
  return createDefaultInput();
}

export function clearQuadraticFormulaCalculator(): QuadraticFormulaInput {
  return createBlankInput();
}

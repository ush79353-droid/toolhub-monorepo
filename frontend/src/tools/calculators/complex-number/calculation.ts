/**
 * Complex number operations — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  OPERATION_LABELS,
  type AngleUnit,
  type ComplexNumberResult,
  type ComplexOperation,
  type DecimalPrecision,
  isBinaryOperation,
} from './types';

export { DISCLAIMER, MODEL_NOTE, OPERATION_LABELS };

const SNAP = 1e12;
const EPS = 1e-14;

export interface Complex {
  re: number;
  im: number;
}

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatDec(n: number, precision: DecimalPrecision): string {
  const v = snap(n);
  if (Object.is(v, -0) || v === 0) return (0).toFixed(precision);
  return v.toFixed(precision);
}

/** Compact complex string with user precision. */
export function formatComplex(
  re: number,
  im: number,
  precision: DecimalPrecision,
): string {
  const a = snap(re);
  const b = snap(im);
  if (Math.abs(b) < EPS) return formatDec(a, precision);
  if (Math.abs(a) < EPS) {
    if (Math.abs(b - 1) < EPS) return 'i';
    if (Math.abs(b + 1) < EPS) return '−i';
    return b < 0
      ? `−${formatDec(Math.abs(b), precision)}i`
      : `${formatDec(b, precision)}i`;
  }
  const imagAbs = formatDec(Math.abs(b), precision);
  const imagPart = Math.abs(Math.abs(b) - 1) < EPS ? 'i' : `${imagAbs}i`;
  if (b < 0) return `${formatDec(a, precision)} − ${imagPart}`;
  return `${formatDec(a, precision)} + ${imagPart}`;
}

export function modulus(z: Complex): number {
  return snap(Math.hypot(z.re, z.im));
}

export function argument(z: Complex): number | null {
  if (Math.abs(z.re) < EPS && Math.abs(z.im) < EPS) return null;
  return Math.atan2(z.im, z.re);
}

export function formatAngle(
  rad: number,
  unit: AngleUnit,
  precision: DecimalPrecision,
): string {
  if (unit === 'radians') return `${formatDec(rad, precision)} rad`;
  return `${formatDec((rad * 180) / Math.PI, precision)}°`;
}

export function add(z1: Complex, z2: Complex): Complex {
  return { re: snap(z1.re + z2.re), im: snap(z1.im + z2.im) };
}

export function subtract(z1: Complex, z2: Complex): Complex {
  return { re: snap(z1.re - z2.re), im: snap(z1.im - z2.im) };
}

export function multiply(z1: Complex, z2: Complex): Complex {
  return {
    re: snap(z1.re * z2.re - z1.im * z2.im),
    im: snap(z1.re * z2.im + z1.im * z2.re),
  };
}

export function divide(
  z1: Complex,
  z2: Complex,
): { ok: true; value: Complex } | { ok: false; error: string } {
  const den = z2.re * z2.re + z2.im * z2.im;
  if (den < EPS) {
    return { ok: false, error: 'Division by zero: z₂ cannot be 0.' };
  }
  return {
    ok: true,
    value: {
      re: snap((z1.re * z2.re + z1.im * z2.im) / den),
      im: snap((z1.im * z2.re - z1.re * z2.im) / den),
    },
  };
}

export function conjugate(z: Complex): Complex {
  return { re: snap(z.re), im: snap(-z.im) };
}

export function reciprocal(
  z: Complex,
): { ok: true; value: Complex } | { ok: false; error: string } {
  const den = z.re * z.re + z.im * z.im;
  if (den < EPS) {
    return { ok: false, error: 'Reciprocal undefined for z₁ = 0.' };
  }
  return {
    ok: true,
    value: { re: snap(z.re / den), im: snap(-z.im / den) },
  };
}

/** Principal square root (non-negative real part). */
export function sqrtComplex(z: Complex): Complex {
  const a = z.re;
  const b = z.im;
  if (Math.abs(a) < EPS && Math.abs(b) < EPS) return { re: 0, im: 0 };
  const r = Math.hypot(a, b);
  const u = Math.sqrt((r + a) / 2);
  const sign = b < 0 ? -1 : 1;
  const v = sign * Math.sqrt(Math.max(0, (r - a) / 2));
  return { re: snap(u), im: snap(v) };
}

export function expComplex(z: Complex): Complex {
  const ea = Math.exp(z.re);
  return {
    re: snap(ea * Math.cos(z.im)),
    im: snap(ea * Math.sin(z.im)),
  };
}

export function lnComplex(
  z: Complex,
): { ok: true; value: Complex } | { ok: false; error: string } {
  const r = modulus(z);
  if (r < EPS) {
    return { ok: false, error: 'Natural log undefined for z₁ = 0.' };
  }
  const th = argument(z)!;
  return { ok: true, value: { re: snap(Math.log(r)), im: snap(th) } };
}

/**
 * Principal power z₁^z₂ = exp(z₂ · Ln(z₁)).
 * 0^w: defined only when w is real and positive → 0.
 */
export function powerComplex(
  z1: Complex,
  z2: Complex,
): { ok: true; value: Complex } | { ok: false; error: string } {
  const r1 = modulus(z1);
  if (r1 < EPS) {
    if (Math.abs(z2.im) < EPS && z2.re > 0) {
      return { ok: true, value: { re: 0, im: 0 } };
    }
    return {
      ok: false,
      error: '0^z₂ is undefined unless z₂ is a positive real number.',
    };
  }
  const ln = lnComplex(z1);
  if (!ln.ok) return ln;
  return { ok: true, value: expComplex(multiply(z2, ln.value)) };
}

export function polarString(
  z: Complex,
  unit: AngleUnit,
  precision: DecimalPrecision,
): string | null {
  const r = modulus(z);
  const th = argument(z);
  if (th == null) return null;
  return `${formatDec(r, precision)} ∠ ${formatAngle(th, unit, precision)}`;
}

export type BuildArgs = {
  z1: Complex;
  z2: Complex;
  operation: ComplexOperation;
  precision: DecimalPrecision;
  angleUnit: AngleUnit;
};

export type BuildOutcome =
  | { ok: true; result: ComplexNumberResult }
  | { ok: false; error: string };

export function buildComplexNumberResult(args: BuildArgs): BuildOutcome {
  const { z1, z2, operation, precision, angleUnit } = args;
  const label = OPERATION_LABELS[operation];
  const z1f = formatComplex(z1.re, z1.im, precision);
  const z2f = formatComplex(z2.re, z2.im, precision);
  const z1Mod = modulus(z1);
  const z1Arg = argument(z1);
  const z1ArgFmt =
    z1Arg == null ? 'undefined' : formatAngle(z1Arg, angleUnit, precision);
  const z2Mod = modulus(z2);
  const z2Arg = argument(z2);
  const z2ArgFmt =
    z2Arg == null ? 'undefined' : formatAngle(z2Arg, angleUnit, precision);

  let out: Complex | null = null;
  let scalar: number | null = null;
  const steps: string[] = [];

  steps.push(`Step 1: z₁ = ${z1f}`);
  if (isBinaryOperation(operation)) {
    steps.push(`Step 2: z₂ = ${z2f}`);
  }

  switch (operation) {
    case 'add': {
      out = add(z1, z2);
      steps.push(
        `Step 3: (a+c) + (b+d)i = ${formatDec(out.re, precision)} + ${formatDec(out.im, precision)}i`,
      );
      break;
    }
    case 'subtract': {
      out = subtract(z1, z2);
      steps.push(
        `Step 3: (a−c) + (b−d)i = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'multiply': {
      out = multiply(z1, z2);
      steps.push(
        `Step 3: (ac−bd) + (ad+bc)i = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'divide': {
      const d = divide(z1, z2);
      if (!d.ok) return { ok: false, error: d.error };
      out = d.value;
      steps.push(
        `Step 3: Multiply by conjugate of z₂; |z₂|² = ${formatDec(z2Mod * z2Mod, precision)}`,
      );
      steps.push(
        `Step 4: Quotient = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'power': {
      const p = powerComplex(z1, z2);
      if (!p.ok) return { ok: false, error: p.error };
      out = p.value;
      steps.push('Step 3: z₁^z₂ = exp(z₂ · Ln(z₁)) (principal branch)');
      steps.push(
        `Step 4: Result = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'modulus': {
      scalar = z1Mod;
      steps.push(
        `Step 2: |z₁| = √(a² + b²) = ${formatDec(scalar, precision)}`,
      );
      break;
    }
    case 'argument': {
      if (z1Arg == null) {
        return { ok: false, error: 'Argument of 0 is undefined.' };
      }
      scalar = angleUnit === 'degrees' ? (z1Arg * 180) / Math.PI : z1Arg;
      steps.push(
        `Step 2: arg(z₁) = atan2(b, a) = ${formatAngle(z1Arg, angleUnit, precision)}`,
      );
      break;
    }
    case 'conjugate': {
      out = conjugate(z1);
      steps.push(
        `Step 2: z̄₁ = a − bi = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'reciprocal': {
      const r = reciprocal(z1);
      if (!r.ok) return { ok: false, error: r.error };
      out = r.value;
      steps.push(
        `Step 2: 1/z₁ = z̄₁ / |z₁|² = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'sqrt': {
      out = sqrtComplex(z1);
      steps.push(
        `Step 2: Principal √z₁ = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'exp': {
      out = expComplex(z1);
      steps.push(
        `Step 2: e^z₁ = e^a (cos b + i sin b) = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
    case 'ln': {
      const L = lnComplex(z1);
      if (!L.ok) return { ok: false, error: L.error };
      out = L.value;
      steps.push(
        `Step 2: Ln(z₁) = ln|z₁| + i arg(z₁) = ${formatComplex(out.re, out.im, precision)}`,
      );
      break;
    }
  }

  if (scalar != null) {
    const result: ComplexNumberResult = {
      operation,
      operationLabel: label,
      z1Formatted: z1f,
      z2Formatted: null,
      resultReal: snap(scalar),
      resultImag: 0,
      resultFormatted: formatDec(scalar, precision),
      isScalar: true,
      scalarValue: snap(scalar),
      modulus: Math.abs(snap(scalar)),
      modulusFormatted: formatDec(Math.abs(snap(scalar)), precision),
      argumentRad: scalar >= 0 ? 0 : Math.PI,
      argumentDeg: scalar >= 0 ? 0 : 180,
      argumentFormatted:
        scalar >= 0
          ? formatAngle(0, angleUnit, precision)
          : formatAngle(Math.PI, angleUnit, precision),
      polarFormatted: formatDec(Math.abs(snap(scalar)), precision),
      z1Modulus: z1Mod,
      z1ArgumentFormatted: z1ArgFmt,
      z2Modulus: null,
      z2ArgumentFormatted: null,
      steps,
      secondaryLines: [
        `Operation: ${label}`,
        `z₁ = ${z1f}`,
        `Result = ${formatDec(scalar, precision)}`,
      ],
      explanation: `${label} of ${z1f} is ${formatDec(scalar, precision)}.`,
    };
    return { ok: true, result };
  }

  if (!out) {
    return { ok: false, error: 'Unable to compute result.' };
  }

  const outMod = modulus(out);
  const outArg = argument(out);
  const outArgFmt =
    outArg == null ? 'undefined' : formatAngle(outArg, angleUnit, precision);
  const polar =
    outArg == null
      ? formatDec(0, precision)
      : `${formatDec(outMod, precision)} (cos ${formatAngle(outArg, angleUnit, precision)} + i sin ${formatAngle(outArg, angleUnit, precision)})`;

  const resultFormatted = formatComplex(out.re, out.im, precision);
  const binary = isBinaryOperation(operation);

  const result: ComplexNumberResult = {
    operation,
    operationLabel: label,
    z1Formatted: z1f,
    z2Formatted: binary ? z2f : null,
    resultReal: out.re,
    resultImag: out.im,
    resultFormatted,
    isScalar: false,
    scalarValue: null,
    modulus: outMod,
    modulusFormatted: formatDec(outMod, precision),
    argumentRad: outArg ?? 0,
    argumentDeg: outArg == null ? 0 : (outArg * 180) / Math.PI,
    argumentFormatted: outArgFmt,
    polarFormatted: polar,
    z1Modulus: z1Mod,
    z1ArgumentFormatted: z1ArgFmt,
    z2Modulus: binary ? z2Mod : null,
    z2ArgumentFormatted: binary ? z2ArgFmt : null,
    steps,
    secondaryLines: [
      `Operation: ${label}`,
      `z₁ = ${z1f}`,
      ...(binary ? [`z₂ = ${z2f}`] : []),
      `Result = ${resultFormatted}`,
      `Real = ${formatDec(out.re, precision)}`,
      `Imag = ${formatDec(out.im, precision)}`,
      `|result| = ${formatDec(outMod, precision)}`,
      `arg = ${outArgFmt}`,
    ],
    explanation: binary
      ? `${label}: ${z1f} with ${z2f} → ${resultFormatted}.`
      : `${label} of ${z1f} → ${resultFormatted}.`,
  };

  return { ok: true, result };
}

export function formatResultSummary(
  result: ComplexNumberResult,
  pageUrl: string,
): string {
  return [
    result.explanation,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

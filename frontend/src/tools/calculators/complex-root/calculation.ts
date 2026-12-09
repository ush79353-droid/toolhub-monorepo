/**
 * Complex nth roots — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MAX_ROOT_DEGREE,
  MODEL_NOTE,
  type AngleUnit,
  type ComplexRootEntry,
  type ComplexRootResult,
  type DecimalPrecision,
  type OutputForm,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MAX_ROOT_DEGREE };

const SNAP = 1e12;
const EPS = 1e-14;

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

export function formatAngle(
  rad: number,
  unit: AngleUnit,
  precision: DecimalPrecision,
): string {
  if (unit === 'radians') return `${formatDec(rad, precision)} rad`;
  return `${formatDec((rad * 180) / Math.PI, precision)}°`;
}

export function formatPolar(
  magnitude: number,
  argRad: number,
  unit: AngleUnit,
  precision: DecimalPrecision,
): string {
  return `${formatDec(magnitude, precision)}∠${formatAngle(argRad, unit, precision)}`;
}

export function toRadians(theta: number, unit: AngleUnit): number {
  return unit === 'degrees' ? (theta * Math.PI) / 180 : theta;
}

export function normalizeArg(rad: number): number {
  let t = rad;
  while (t <= -Math.PI) t += 2 * Math.PI;
  while (t > Math.PI) t -= 2 * Math.PI;
  return snap(t);
}

export function cartesianToPolar(
  re: number,
  im: number,
): { r: number; theta: number | null } {
  const r = snap(Math.hypot(re, im));
  if (r < EPS) return { r: 0, theta: null };
  return { r, theta: Math.atan2(im, re) };
}

export function polarToCartesian(
  r: number,
  thetaRad: number,
): { re: number; im: number } {
  return {
    re: snap(r * Math.cos(thetaRad)),
    im: snap(r * Math.sin(thetaRad)),
  };
}

export type BuildRootArgs = {
  re: number;
  im: number;
  n: number;
  outputForm: OutputForm;
  precision: DecimalPrecision;
  angleUnit: AngleUnit;
};

export function calculateComplexRoots(args: BuildRootArgs): ComplexRootResult {
  const { re, im, n, outputForm, precision, angleUnit } = args;
  const a = snap(re);
  const b = snap(im);
  const { r, theta } = cartesianToPolar(a, b);
  const zFormatted = formatComplex(a, b, precision);
  const zPolarFormatted =
    theta == null
      ? formatDec(0, precision)
      : formatPolar(r, theta, angleUnit, precision);

  if (r < EPS) {
    const entry: ComplexRootEntry = {
      k: 0,
      re: 0,
      im: 0,
      magnitude: 0,
      argRad: 0,
      argDeg: 0,
      cartesianFormatted: formatDec(0, precision),
      polarFormatted: formatPolar(0, 0, angleUnit, precision),
    };
    return {
      n,
      zRe: 0,
      zIm: 0,
      zMagnitude: 0,
      zArgRad: null,
      zFormatted: formatDec(0, precision),
      zPolarFormatted: formatPolar(0, 0, angleUnit, precision),
      rootMagnitude: 0,
      isZero: true,
      multiplicity: n,
      roots: [entry],
      outputForm,
      precision,
      angleUnit,
      steps: [
        'Step 1: z = 0',
        `Step 2: Every nth root of 0 is 0 (multiplicity ${n})`,
      ],
      secondaryLines: [
        `z = 0`,
        `n = ${n}`,
        `Unique root: 0 (×${n})`,
      ],
      explanation: `The only nth root of 0 is 0 (shown once; multiplicity ${n}).`,
    };
  }

  const rootMag = snap(Math.pow(r, 1 / n));
  const th = theta!;
  const roots: ComplexRootEntry[] = [];

  for (let k = 0; k < n; k++) {
    const arg = (th + 2 * Math.PI * k) / n;
    const cart = polarToCartesian(rootMag, arg);
    roots.push({
      k,
      re: cart.re,
      im: cart.im,
      magnitude: rootMag,
      argRad: snap(arg),
      argDeg: snap((arg * 180) / Math.PI),
      cartesianFormatted: formatComplex(cart.re, cart.im, precision),
      polarFormatted: formatPolar(rootMag, arg, angleUnit, precision),
    });
  }

  const steps = [
    `Step 1: z = ${zFormatted} → r = ${formatDec(r, precision)}, θ = ${formatAngle(th, angleUnit, precision)}`,
    `Step 2: Root magnitude ⁿ√r = ${formatDec(rootMag, precision)}`,
    `Step 3: For k = 0…${n - 1}, arg_k = (θ + 2πk)/n`,
    `Step 4: w_k = ⁿ√r (cos arg_k + i sin arg_k)`,
  ];

  const secondaryLines = [
    `z = ${zFormatted}`,
    `Polar: ${zPolarFormatted}`,
    `n = ${n}`,
    `|w_k| = ${formatDec(rootMag, precision)}`,
    ...roots.map(
      (w) =>
        `w${w.k} = ${w.cartesianFormatted} = ${w.polarFormatted}`,
    ),
  ];

  return {
    n,
    zRe: a,
    zIm: b,
    zMagnitude: r,
    zArgRad: th,
    zFormatted,
    zPolarFormatted,
    rootMagnitude: rootMag,
    isZero: false,
    multiplicity: 1,
    roots,
    outputForm,
    precision,
    angleUnit,
    steps,
    secondaryLines,
    explanation: `${n} distinct ${n}th roots of ${zFormatted} on a circle of radius ${formatDec(rootMag, precision)}.`,
  };
}

export function formatResultSummary(
  result: ComplexRootResult,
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

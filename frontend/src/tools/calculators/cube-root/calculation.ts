/**
 * Cube root — pure engine (Math.cbrt; never pow for negatives).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CubeRootResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const EPS = 1e-9;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const v = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(v)) return String(v);
  return v
    .toFixed(10)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function nearlyEqual(a: number, b: number): boolean {
  const scale = Math.max(1, Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= EPS * scale;
}

/** Real cube root — Math.cbrt (handles negatives). */
export function calculateCubeRoot(x: number): number {
  if (!Number.isFinite(x)) return NaN;
  const y = Math.cbrt(x);
  return Object.is(y, -0) ? 0 : y;
}

export function primeFactors(n: number): Map<number, number> {
  const map = new Map<number, number>();
  let v = Math.abs(Math.trunc(n));
  if (v < 2) return map;
  for (let p = 2; p * p <= v; p++) {
    while (v % p === 0) {
      map.set(p, (map.get(p) ?? 0) + 1);
      v /= p;
    }
  }
  if (v > 1) map.set(v, (map.get(v) ?? 0) + 1);
  return map;
}

/**
 * Simplify ∛n for integer n: ∛(a³·b) = a∛b (sign absorbed into a).
 */
export function simplifyCubeRoot(
  n: number,
): { coeff: number; radicand: number } | null {
  if (!Number.isInteger(n) || n === 0) return null;
  const sign = n < 0 ? -1 : 1;
  const factors = primeFactors(n);
  let coeff = 1;
  let radicand = 1;
  for (const [p, exp] of factors) {
    const cubes = Math.floor(exp / 3);
    const rem = exp % 3;
    coeff *= p ** cubes;
    radicand *= p ** rem;
  }
  coeff *= sign;
  return { coeff, radicand };
}

export function isPerfectCubeInteger(x: number): boolean {
  if (!Number.isInteger(x)) return false;
  const r = Math.round(Math.cbrt(x));
  return r * r * r === x;
}

/** Exact when verification holds and root is integer or short decimal. */
export function isExactRoot(x: number, root: number): boolean {
  if (!nearlyEqual(root * root * root, x)) return false;
  if (Number.isInteger(root)) return true;
  const scaled = root * 1000;
  return nearlyEqual(scaled, Math.round(scaled));
}

export function buildCubeRootResult(x: number): CubeRootResult | null {
  if (!Number.isFinite(x)) return null;
  const rootRaw = calculateCubeRoot(x);
  if (!Number.isFinite(rootRaw)) return null;

  const perfect = isPerfectCubeInteger(x);
  const root = perfect ? Math.round(rootRaw) : rootRaw;
  const verification = root * root * root;
  const verified = nearlyEqual(verification, x);
  const exact = perfect || isExactRoot(x, root);

  let simplifiedCoeff: number | null = null;
  let simplifiedRadicand: number | null = null;
  let simplifiedLabel: string | null = null;

  if (Number.isInteger(x) && x !== 0) {
    const sim = simplifyCubeRoot(x);
    if (sim) {
      simplifiedCoeff = sim.coeff;
      simplifiedRadicand = sim.radicand;
      if (sim.radicand === 1) {
        simplifiedLabel = formatNum(sim.coeff);
      } else if (Math.abs(sim.coeff) === 1) {
        simplifiedLabel =
          sim.coeff < 0 ? `−∛${sim.radicand}` : `∛${sim.radicand}`;
      } else {
        simplifiedLabel = `${formatNum(sim.coeff)}∛${sim.radicand}`;
      }
    }
  }

  const fx = formatNum(x);
  const finalFormatted = perfect
    ? String(root)
    : exact
      ? formatNum(root)
      : formatNum(Number(root.toPrecision(8)));

  const showSimplified =
    simplifiedLabel != null &&
    simplifiedRadicand != null &&
    simplifiedRadicand !== 1;

  const steps: string[] = [`Step 1 — Identify the number: x = ${fx}`];

  if (perfect) {
    steps.push(
      `Step 2 — Recognize a perfect cube: ${finalFormatted}³ = ${fx}`,
    );
    steps.push(
      `Step 3 — Apply the cube root: ∛${fx} = ∛(${finalFormatted}³) = ${finalFormatted}`,
    );
    steps.push(
      `Step 4 — Verify: ${finalFormatted} × ${finalFormatted} × ${finalFormatted} = ${fx}`,
    );
  } else if (showSimplified) {
    steps.push(
      `Step 2 — Factor and extract cubes: ∛${fx} = ${simplifiedLabel}`,
    );
    steps.push(
      `Step 3 — Decimal approximation: ∛${fx} ≈ ${finalFormatted}`,
    );
    steps.push(
      `Step 4 — Verify: (${finalFormatted})³ ≈ ${formatNum(verification)}`,
    );
  } else {
    steps.push(
      `Step 2 — Compute the real cube root: ∛${fx} ≈ ${finalFormatted}`,
    );
    steps.push(
      'Step 3 — Not a perfect cube (exact integer root unavailable)',
    );
    steps.push(
      `Step 4 — Verify: (${finalFormatted})³ ≈ ${formatNum(verification)}`,
    );
  }

  return {
    x,
    root,
    formattedX: fx,
    formattedRoot: finalFormatted,
    isPerfectCube: perfect,
    isExact: exact,
    simplifiedCoeff,
    simplifiedRadicand,
    simplifiedLabel: showSimplified ? simplifiedLabel : perfect ? finalFormatted : null,
    verification,
    formattedVerification: formatNum(verification),
    verified,
    primaryResult: `∛${fx} = ${finalFormatted}`,
    steps,
    secondaryLines: [
      `Original: ${fx}`,
      `Cube root: ${finalFormatted}`,
      perfect
        ? 'Status: Perfect cube (exact)'
        : exact
          ? 'Status: Exact value'
          : 'Status: Approximate',
      showSimplified ? `Simplified: ${simplifiedLabel}` : '',
      verified ? 'Verification: passed' : 'Verification: check precision',
    ].filter(Boolean),
    explanation: perfect
      ? `${fx} is a perfect cube; ∛${fx} = ${finalFormatted} exactly.`
      : `∛${fx} ≈ ${finalFormatted}. Every real number has exactly one real cube root.`,
  };
}

export function formatResultSummary(
  result: CubeRootResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

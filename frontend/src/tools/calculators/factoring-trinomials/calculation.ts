/**
 * Factor quadratic trinomials ax²+bx+c over integers/rationals — pure engine.
 */

import {
  DISCLAIMER,
  METHOD_LABELS,
  MODEL_NOTE,
  type FactorPair,
  type FactoringMethod,
  type FactoringTrinomialsResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, METHOD_LABELS };

const EPS = 1e-9;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const frac = /^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/.exec(t);
  if (frac) {
    const num = Number(frac[1]);
    const den = Number(frac[2]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0) || Math.abs(n) < EPS) return '0';
  const neg = n < 0;
  const abs = Math.abs(n);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toPrecision(12).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function nearInt(n: number): boolean {
  return Math.abs(n - Math.round(n)) < 1e-8;
}

function asInt(n: number): number {
  return Math.round(n);
}

function gcd2(a: number, b: number): number {
  let x = Math.abs(asInt(a));
  let y = Math.abs(asInt(b));
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function gcd3(a: number, b: number, c: number): number {
  return gcd2(gcd2(a, b), c);
}

function divisors(n: number): number[] {
  const N = Math.abs(asInt(n));
  if (N === 0) return [0];
  const pos: number[] = [];
  for (let i = 1; i * i <= N; i++) {
    if (N % i === 0) {
      pos.push(i);
      if (i * i !== N) pos.push(N / i);
    }
  }
  pos.sort((a, b) => a - b);
  const out: number[] = [];
  for (const d of pos) out.push(d, -d);
  return out;
}

/**
 * Find m such that m·(a,b,c) are integers.
 * Returns integer coeffs of m·poly so original = (1/m)(A x²+B x+C).
 */
export function toIntegerTriple(
  a: number,
  b: number,
  c: number,
): { A: number; B: number; C: number; m: number } | null {
  const tryM = (m: number) => {
    const A = a * m;
    const B = b * m;
    const C = c * m;
    if (nearInt(A) && nearInt(B) && nearInt(C)) {
      return { A: asInt(A), B: asInt(B), C: asInt(C), m };
    }
    return null;
  };

  for (let k = 0; k <= 6; k++) {
    const hit = tryM(10 ** k);
    if (hit) return hit;
  }
  for (let m = 2; m <= 48; m++) {
    if (m % 10 === 0) continue; // already covered by powers of 10
    const hit = tryM(m);
    if (hit) return hit;
  }
  return null;
}

function term(coeff: number, mono: string, first: boolean): string {
  if (Math.abs(coeff) < EPS) return '';
  const abs = Math.abs(coeff);
  const body =
    mono === ''
      ? formatNum(abs)
      : abs === 1
        ? mono
        : `${formatNum(abs)}${mono}`;
  if (first) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export function formatPolynomial(a: number, b: number, c: number): string {
  const parts = [
    term(a, 'x²', true),
    term(b, 'x', false),
    term(c, '', false),
  ].filter(Boolean);
  return parts.join('') || '0';
}

function formatBinomial(p: number, q: number): string {
  if (Math.abs(p) < EPS) return formatNum(q);
  const left = p === 1 ? 'x' : p === -1 ? '−x' : `${formatNum(p)}x`;
  if (Math.abs(q) < EPS) return left;
  return q < 0
    ? `${left} − ${formatNum(Math.abs(q))}`
    : `${left} + ${formatNum(q)}`;
}

export function formatFactoredExpression(
  gcf: number,
  pair: FactorPair,
  perfectSquare: boolean,
): string {
  const { p, q, r, s } = pair;
  let core: string;

  if (perfectSquare && p === r && q === s) {
    core = `(${formatBinomial(p, q)})²`;
  } else if (Math.abs(q) < EPS && Math.abs(p) === 1) {
    core = `x(${formatBinomial(r, s)})`;
  } else if (Math.abs(q) < EPS) {
    core = `${formatNum(p)}x(${formatBinomial(r, s)})`;
  } else {
    core = `(${formatBinomial(p, q)})(${formatBinomial(r, s)})`;
  }

  if (gcf === 1) return core;
  if (gcf === -1) return `−${core}`;
  // 2(x+2)(x+3) — omit · before '(' or 'x'
  if (core.startsWith('(') || core.startsWith('x') || core.startsWith('−')) {
    return `${formatNum(gcf)}${core}`;
  }
  return `${formatNum(gcf)}(${core})`;
}

/** Prefer (larger |leading|)(smaller); when tied prefer positive first leading. */
function canonicalizePair(pair: FactorPair): FactorPair {
  const { p, q, r, s } = pair;
  const swap = { p: r, q: s, r: p, s: q };
  if (Math.abs(p) < Math.abs(r)) return swap;
  if (Math.abs(p) === Math.abs(r) && p < r) return swap;
  return pair;
}

/** Find integer (p,q)(r,s) with pr=A, qs=C, ps+qr=B. */
export function findIntegerFactors(
  A: number,
  B: number,
  C: number,
): FactorPair | null {
  if (A === 0) return null;

  if (C === 0) {
    return canonicalizePair({ p: 1, q: 0, r: A, s: B });
  }

  for (const p of divisors(A)) {
    if (p === 0 || A % p !== 0) continue;
    const r = A / p;
    for (const q of divisors(C)) {
      if (q === 0 ? C !== 0 : C % q !== 0) continue;
      const s = q === 0 ? 0 : C / q;
      if (p * s + q * r === B) {
        return canonicalizePair({ p, q, r, s });
      }
    }
  }
  return null;
}

export function detectPerfectSquare(
  A: number,
  B: number,
  C: number,
): FactorPair | null {
  if (A <= 0) return null;
  const sqrtA = Math.round(Math.sqrt(A));
  if (sqrtA * sqrtA !== A) return null;
  if (C < 0) return null;
  const sqrtC = Math.round(Math.sqrt(C));
  if (sqrtC * sqrtC !== C) return null;
  const p = sqrtA;
  for (const q of [sqrtC, -sqrtC]) {
    if (2 * p * q === B) return { p, q, r: p, s: q };
  }
  if (C === 0 && B === 0) return { p, q: 0, r: p, s: 0 };
  return null;
}

export function calculateDiscriminant(a: number, b: number, c: number): number {
  return b * b - 4 * a * c;
}

export function findACSplit(
  A: number,
  B: number,
  C: number,
): { m: number; n: number } | null {
  const ac = A * C;
  if (ac === 0) {
    // one of m,n is 0
    if (B === 0) return { m: 0, n: 0 };
    return { m: 0, n: B };
  }
  for (const m of divisors(ac)) {
    if (m === 0) continue;
    if (ac % m !== 0) continue;
    const n = ac / m;
    if (m + n === B) return { m, n };
  }
  return null;
}

function expandVerify(
  gcf: number,
  pair: FactorPair,
): { a: number; b: number; c: number } {
  const { p, q, r, s } = pair;
  return {
    a: gcf * p * r,
    b: gcf * (p * s + q * r),
    c: gcf * q * s,
  };
}

function chooseMethod(
  requested: FactoringMethod,
  A: number,
  pair: FactorPair | null,
  perfect: FactorPair | null,
): FactoringMethod {
  if (requested !== 'auto') return requested;
  if (perfect) return 'perfect-square';
  if (Math.abs(A) === 1) return 'inspection';
  if (pair) return 'ac';
  return 'ac';
}

function buildSteps(
  method: FactoringMethod,
  a: number,
  b: number,
  c: number,
  A: number,
  B: number,
  C: number,
  gcf: number,
  mScale: number,
  pair: FactorPair | null,
  perfect: boolean,
  factored: string,
  factorable: boolean,
): string[] {
  const steps: string[] = [];
  steps.push(
    `Identify coefficients: a = ${formatNum(a)}, b = ${formatNum(b)}, c = ${formatNum(c)}.`,
  );
  steps.push(`Polynomial: ${formatPolynomial(a, b, c)}`);

  if (mScale !== 1) {
    steps.push(
      `Scale by ${formatNum(mScale)} to clear decimals: work with ${formatPolynomial(asInt(a * mScale), asInt(b * mScale), asInt(c * mScale))}.`,
    );
  }

  if (gcf !== 1) {
    steps.push(
      `Factor out ${formatNum(gcf)}: ${formatNum(gcf)}(${formatPolynomial(A, B, C)}).`,
    );
  }

  if (!factorable || !pair) {
    const D = calculateDiscriminant(a, b, c);
    steps.push(
      `Search integer pairs with product ac = ${formatNum(A * C)} and sum ${formatNum(B)}.`,
    );
    steps.push('No suitable rational linear factors found.');
    steps.push(`Discriminant D = b² − 4ac = ${formatNum(D)}.`);
    if (D < 0) {
      steps.push(
        'D < 0 → complex roots; not factorable into real linear factors.',
      );
    } else if (Math.abs(D) < EPS) {
      steps.push('D = 0 → repeated root, but not a rational perfect square here.');
    } else {
      steps.push('D > 0 → real irrational roots; not factorable over the rationals.');
    }
    return steps;
  }

  if (method === 'perfect-square' || perfect) {
    steps.push('Recognize a perfect square trinomial.');
    steps.push(
      `${formatPolynomial(A, B, C)} = (${formatBinomial(pair.p, pair.q)})²`,
    );
  } else if (method === 'inspection' || Math.abs(A) === 1) {
    steps.push('Factor by inspection.');
    steps.push(
      `Find two numbers with product ${formatNum(C)} and sum ${formatNum(B)}: ${formatNum(pair.q)} and ${formatNum(pair.s)}.`,
    );
  } else if (method === 'grouping') {
    const split = findACSplit(A, B, C);
    steps.push('Factor by grouping (after splitting the middle term).');
    if (split) {
      steps.push(
        `Split: ${formatNum(A)}x² + ${formatNum(split.m)}x + ${formatNum(split.n)}x + ${formatNum(C)}`,
      );
      steps.push('Factor each group and extract the common binomial.');
    }
  } else {
    const ac = A * C;
    const split = findACSplit(A, B, C);
    steps.push(
      `AC method: ac = ${formatNum(A)} × ${formatNum(C)} = ${formatNum(ac)}.`,
    );
    if (split) {
      steps.push(
        `Numbers m, n with m + n = ${formatNum(B)} and m × n = ${formatNum(ac)}: ${formatNum(split.m)} and ${formatNum(split.n)}.`,
      );
      steps.push(
        `Split the middle term: ${formatNum(A)}x² + ${formatNum(split.m)}x + ${formatNum(split.n)}x + ${formatNum(C)}`,
      );
      steps.push('Group terms and factor out the common binomial.');
    }
  }

  steps.push(`Factored form: ${factored}`);
  steps.push('Expand the factors to verify against the original polynomial.');
  return steps;
}

export function factorTrinomial(
  a: number,
  b: number,
  c: number,
  method: FactoringMethod = 'auto',
): FactoringTrinomialsResult {
  const polynomial = formatPolynomial(a, b, c);
  const scaled = toIntegerTriple(a, b, c);
  const D = calculateDiscriminant(a, b, c);

  if (!scaled) {
    return {
      a,
      b,
      c,
      polynomial,
      factored:
        'This trinomial cannot be factored into rational linear factors.',
      methodRequested: method,
      methodUsed: method === 'auto' ? 'ac' : method,
      methodLabel: METHOD_LABELS[method === 'auto' ? 'ac' : method],
      factorable: false,
      verified: false,
      verificationNote:
        'Coefficients could not be converted to a simple rational triple.',
      gcf: 1,
      factorPair: null,
      discriminant: D,
      rootNature: D < 0 ? 'complex' : Math.abs(D) < EPS ? 'repeated' : 'two-real',
      rootsNote:
        D < 0
          ? 'Complex roots via the quadratic formula.'
          : 'Real roots may exist but rational linear factors were not found.',
      primaryResult: 'Not factorable over the rationals',
      steps: [
        `Polynomial: ${polynomial}`,
        'Could not normalize coefficients for integer/rational AC factoring.',
        `Discriminant D = ${formatNum(D)}.`,
      ],
      secondaryLines: [`D = ${formatNum(D)}`],
      explanation:
        'This trinomial cannot be factored into rational linear factors with the available coefficient precision.',
    };
  }

  const mScale = scaled.m;
  let A = scaled.A;
  let B = scaled.B;
  let C = scaled.C;

  // original = (1/mScale)(A x²+B x+C). Extract integer GCF from A,B,C.
  let gInner = gcd3(A, B, C);
  if (A < 0) gInner = -gInner;
  A /= gInner;
  B /= gInner;
  C /= gInner;

  // Combined front coefficient for original poly: gInner / mScale
  const front = gInner / mScale;

  const perfect = detectPerfectSquare(A, B, C);
  let pair: FactorPair | null = null;

  if (method === 'perfect-square') {
    pair = perfect;
  } else {
    pair = perfect && method === 'auto' ? perfect : findIntegerFactors(A, B, C);
    if (!pair) pair = findIntegerFactors(A, B, C);
  }

  const methodUsed = chooseMethod(method, A, pair, perfect);
  const isPerfect = Boolean(
    pair && perfect && pair.p === perfect.p && pair.q === perfect.q,
  );

  const factorable = pair != null;
  let factored: string;
  let verified = false;
  let verificationNote = '';
  let displayGcf = front;

  if (pair) {
    if (nearInt(front)) {
      displayGcf = asInt(front);
      factored = formatFactoredExpression(displayGcf, pair, isPerfect);
      const exp = expandVerify(displayGcf, pair);
      verified =
        Math.abs(exp.a - a) < 1e-6 &&
        Math.abs(exp.b - b) < 1e-6 &&
        Math.abs(exp.c - c) < 1e-6;
    } else {
      const core = formatFactoredExpression(1, pair, isPerfect);
      const g = gInner;
      const den = mScale;
      const gSign = g < 0 ? -1 : 1;
      const gAbs = Math.abs(g);
      const gg = gcd2(gAbs, den);
      const num = (gAbs / gg) * gSign;
      const d = den / gg;
      factored =
        num === -1
          ? `−(1/${formatNum(d)})${core}`
          : num === 1
            ? `(1/${formatNum(d)})${core}`
            : `(${formatNum(num)}/${formatNum(d)})${core}`;
      const exp = expandVerify(gInner, pair);
      verified =
        Math.abs(exp.a / mScale - a) < 1e-6 &&
        Math.abs(exp.b / mScale - b) < 1e-6 &&
        Math.abs(exp.c / mScale - c) < 1e-6;
      displayGcf = front;
    }
    verificationNote = verified
      ? 'Verified: expanded factors match the original polynomial.'
      : 'Verification residual: expansion differs from the original.';
  } else {
    factored =
      'This trinomial cannot be factored into rational linear factors.';
    verificationNote = 'No rational linear factors to verify.';
  }

  let rootNature: FactoringTrinomialsResult['rootNature'];
  let rootsNote: string;
  if (factorable) {
    rootNature = isPerfect
      ? 'repeated'
      : Math.abs(pair!.q) < EPS
        ? 'linear-factor'
        : 'two-rational';
    rootsNote = isPerfect
      ? 'Repeated rational root (perfect square).'
      : 'Rational roots from the linear factors.';
  } else if (D < 0) {
    rootNature = 'complex';
    rootsNote = 'Complex conjugate roots; no real linear factors.';
  } else if (Math.abs(D) < EPS) {
    rootNature = 'repeated';
    rootsNote = 'Repeated real root (not rational perfect square here).';
  } else {
    rootNature = 'two-real';
    rootsNote = 'Two real irrational roots; not factorable over the rationals.';
  }

  const steps = buildSteps(
    methodUsed,
    a,
    b,
    c,
    A,
    B,
    C,
    nearInt(front) ? asInt(front) : gInner,
    mScale,
    pair,
    isPerfect,
    factored,
    factorable,
  );

  return {
    a,
    b,
    c,
    polynomial,
    factored,
    methodRequested: method,
    methodUsed,
    methodLabel: METHOD_LABELS[methodUsed],
    factorable,
    verified,
    verificationNote,
    gcf: displayGcf,
    factorPair: pair,
    discriminant: D,
    rootNature,
    rootsNote,
    primaryResult: factored,
    steps,
    secondaryLines: [
      `Method: ${METHOD_LABELS[methodUsed]}`,
      `Factorable over rationals: ${factorable ? 'yes' : 'no'}`,
      `D = ${formatNum(D)}`,
      verificationNote,
    ],
    explanation: factorable
      ? `${polynomial} factors as ${factored} using ${METHOD_LABELS[methodUsed]}.`
      : `${polynomial} has no rational linear factors. ${rootsNote}`,
  };
}

export function formatResultSummary(
  result: FactoringTrinomialsResult,
  pageUrl: string,
): string {
  return [
    'Factoring Trinomials Calculator',
    result.polynomial,
    result.factored,
    `Method: ${result.methodLabel}`,
    ...result.steps,
    pageUrl,
  ].join('\n');
}

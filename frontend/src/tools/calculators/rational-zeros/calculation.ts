/**
 * Rational Root Theorem — candidates, verification, synthetic division.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CandidateTest,
  type RationalZerosResult,
  type SyntheticStep,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
const EPS = 1e-9;
const SUPERSCRIPTS: Record<number, string> = {
  0: '⁰',
  1: '¹',
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
  7: '⁷',
  8: '⁸',
  9: '⁹',
};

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

export function formatNum(n: number, precision = 4): string {
  const v = snap(n);
  if (Object.is(v, -0) || Math.abs(v) < EPS) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toFixed(precision).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function powerSuffix(power: number): string {
  if (power === 0) return '';
  if (power === 1) return 'x';
  const digits = String(power)
    .split('')
    .map((d) => SUPERSCRIPTS[Number(d)] ?? d)
    .join('');
  return `x${digits}`;
}

/** Ascending coeffs → descending display. */
export function formatPolynomial(coeffs: readonly number[]): string {
  const c = coeffs.map(snap);
  let hi = c.length - 1;
  while (hi > 0 && Math.abs(c[hi]!) < EPS) hi -= 1;
  if (hi === 0 && Math.abs(c[0]!) < EPS) return '0';
  const parts: string[] = [];
  for (let i = hi; i >= 0; i--) {
    const v = c[i]!;
    if (Math.abs(v) < EPS) continue;
    const abs = Math.abs(v);
    const body = powerSuffix(i);
    let term: string;
    if (i === 0) term = formatNum(abs);
    else if (Math.abs(abs - 1) < EPS) term = body;
    else term = `${formatNum(abs)}${body}`;
    if (parts.length === 0) parts.push(v < 0 ? `−${term}` : term);
    else parts.push(v < 0 ? `− ${term}` : `+ ${term}`);
  }
  return parts.join(' ') || '0';
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function getIntegerFactors(n: number): number[] {
  const N = Math.abs(Math.round(n));
  if (N === 0) return [0];
  const out: number[] = [];
  for (let i = 1; i * i <= N; i++) {
    if (N % i === 0) {
      out.push(i);
      if (i * i !== N) out.push(N / i);
    }
  }
  return out.sort((a, b) => a - b);
}

/** Scale decimal coeffs to nearest integers when possible. */
export function toIntegerCoeffs(coeffs: readonly number[]): {
  ints: number[];
  scale: number;
} {
  let scale = 1;
  for (const c of coeffs) {
    const s = String(snap(c));
    const dot = s.indexOf('.');
    if (dot >= 0) {
      const dec = s.length - dot - 1;
      scale = Math.max(scale, 10 ** Math.min(dec, 8));
    }
  }
  const ints = coeffs.map((c) => Math.round(snap(c) * scale));
  let g = 0;
  for (const v of ints) g = gcd(g, v);
  if (g > 1) {
    return { ints: ints.map((v) => v / g), scale: scale / g };
  }
  return { ints, scale };
}

export function formatRational(p: number, q: number): string {
  if (q === 0) return '∞';
  let pp = p;
  let qq = q;
  if (qq < 0) {
    pp = -pp;
    qq = -qq;
  }
  const g = gcd(pp, qq);
  pp /= g;
  qq /= g;
  if (qq === 1) return formatNum(pp);
  return `${formatNum(pp)}/${formatNum(qq)}`;
}

export function generateRationalCandidates(
  a0: number,
  an: number,
): { display: string; value: number; p: number; q: number }[] {
  if (Math.abs(an) < EPS) return [];
  const ps = getIntegerFactors(a0).filter((f) => f !== 0);
  const qs = getIntegerFactors(an).filter((f) => f !== 0);
  if (ps.length === 0) return [];
  const seen = new Set<string>();
  const out: { display: string; value: number; p: number; q: number }[] = [];
  for (const pAbs of ps) {
    for (const qAbs of qs) {
      for (const sign of [1, -1] as const) {
        const p = sign * pAbs;
        const q = qAbs;
        const g = gcd(p, q);
        const pp = p / g;
        const qq = q / g;
        const key = `${pp}/${qq}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          display: formatRational(pp, qq),
          value: snap(pp / qq),
          p: pp,
          q: qq,
        });
      }
    }
  }
  return out.sort((a, b) => a.value - b.value);
}

export function evaluatePolynomial(
  coeffs: readonly number[],
  x: number,
): number {
  let acc = 0;
  for (let i = coeffs.length - 1; i >= 0; i--) {
    acc = snap(acc * x + (coeffs[i] ?? 0));
  }
  return acc;
}

/** Exact zero test for integer coeffs at p/q. */
export function isExactRoot(
  intCoeffs: readonly number[],
  p: number,
  q: number,
): boolean {
  const n = intCoeffs.length - 1;
  let numer = 0n;
  const P = BigInt(Math.round(p));
  const Q = BigInt(Math.round(q));
  for (let i = n; i >= 0; i--) {
    numer =
      numer * P + BigInt(Math.round(intCoeffs[i]!)) * Q ** BigInt(n - i);
  }
  return numer === 0n;
}

/** Ascending poly ÷ linear [-p, q] → ascending quotient. */
export function polyDivideAsc(
  dividend: readonly number[],
  divisor: readonly number[],
): { quotient: number[]; remainder: number } {
  const d = [...dividend.map(snap)];
  while (d.length > 1 && Math.abs(d[d.length - 1]!) < EPS) d.pop();
  const v0 = divisor[0] ?? 0;
  const v1 = divisor[1] ?? 0;
  if (Math.abs(v1) < EPS || d.length < 2) {
    return { quotient: [0], remainder: d[0] ?? 0 };
  }
  const q: number[] = Array.from({ length: d.length - 1 }, () => 0);
  const work = [...d];
  for (let k = work.length - 1; k >= 1; k--) {
    const coeff = snap(work[k]! / v1);
    q[k - 1] = coeff;
    work[k] = 0;
    work[k - 1] = snap(work[k - 1]! - coeff * v0);
  }
  while (q.length > 1 && Math.abs(q[q.length - 1]!) < EPS) q.pop();
  return { quotient: q.length ? q : [0], remainder: snap(work[0] ?? 0) };
}

export function syntheticDivide(
  coeffsDesc: readonly number[],
  root: number,
): { quotientDesc: number[]; remainder: number; brought: number[] } {
  const brought: number[] = [];
  const out: number[] = [];
  let cur = coeffsDesc[0]!;
  out.push(cur);
  brought.push(cur);
  for (let i = 1; i < coeffsDesc.length; i++) {
    cur = snap(cur * root + coeffsDesc[i]!);
    if (i < coeffsDesc.length - 1) {
      out.push(cur);
      brought.push(cur);
    }
  }
  return { quotientDesc: out, remainder: cur, brought };
}

function formatLinearFactor(p: number, q: number): string {
  if (q === 1) {
    if (p === 0) return 'x';
    return `(x ${p < 0 ? '+' : '−'} ${formatNum(Math.abs(p))})`;
  }
  return `(${formatNum(q)}x ${p < 0 ? '+' : '−'} ${formatNum(Math.abs(p))})`;
}

export function factorByRationalRoots(
  intCoeffsAsc: readonly number[],
  roots: { display: string; value: number; p: number; q: number }[],
): {
  factors: string[];
  remainingAsc: number[];
  syntheticSteps: SyntheticStep[];
  multiplicities: number[];
} {
  let current = [...intCoeffsAsc];
  const factors: string[] = [];
  const multiplicities: number[] = [];
  const syntheticSteps: SyntheticStep[] = [];

  for (const r of roots) {
    let mult = 0;
    while (current.length > 1 && isExactRoot(current, r.p, r.q)) {
      const desc = [...current].reverse();
      const syn = syntheticDivide(desc, r.value);
      syntheticSteps.push({
        root: r.display,
        row: desc,
        brought: syn.brought,
        remainder: syn.remainder,
      });
      const { quotient, remainder } = polyDivideAsc(current, [-r.p, r.q]);
      if (Math.abs(remainder) > 1e-6) break;
      current = quotient;
      mult += 1;
      if (mult > 12) break;
    }
    if (mult > 0) {
      const f = formatLinearFactor(r.p, r.q);
      factors.push(mult > 1 ? `${f}${mult === 2 ? '²' : `^${mult}`}` : f);
      multiplicities.push(mult);
    }
  }

  return { factors, remainingAsc: current, syntheticSteps, multiplicities };
}

export function buildRationalZerosResult(
  coeffsAsc: readonly number[],
  showSynthetic: boolean,
): RationalZerosResult {
  const identicallyZero = coeffsAsc.every((c) => Math.abs(c) < EPS);
  if (identicallyZero) {
    return {
      coeffs: coeffsAsc,
      integerCoeffs: [0],
      scale: 1,
      formattedP: '0',
      leading: 0,
      constant: 0,
      zeroMultiplicity: 0,
      factorP: [],
      factorQ: [],
      candidates: [],
      tests: [],
      actualRoots: [],
      actualValues: [],
      multiplicities: [],
      factoredForm: null,
      remainingFormatted: null,
      syntheticSteps: [],
      identicallyZero: true,
      constantNonzero: false,
      primaryResult: 'Identically zero — every number is a root',
      steps: [
        'Step 1 — P(x) = 0 for all x',
        'Step 2 — Every number is a root; no finite candidate list',
      ],
      secondaryLines: ['P(x) ≡ 0'],
      explanation: 'The zero polynomial has every number as a root.',
    };
  }

  const coeffs = [...coeffsAsc.map(snap)];
  while (coeffs.length > 1 && Math.abs(coeffs[coeffs.length - 1]!) < EPS) {
    coeffs.pop();
  }
  const formattedP = formatPolynomial(coeffs);
  const leading = coeffs[coeffs.length - 1]!;
  const constant = coeffs[0]!;

  if (coeffs.length === 1) {
    return {
      coeffs,
      integerCoeffs: coeffs,
      scale: 1,
      formattedP,
      leading,
      constant,
      zeroMultiplicity: 0,
      factorP: [],
      factorQ: [],
      candidates: [],
      tests: [],
      actualRoots: [],
      actualValues: [],
      multiplicities: [],
      factoredForm: null,
      remainingFormatted: formattedP,
      syntheticSteps: [],
      identicallyZero: false,
      constantNonzero: true,
      primaryResult: 'No roots (nonzero constant)',
      steps: [
        `Step 1 — P(x) = ${formattedP}`,
        'Step 2 — Nonzero constant has no zeros',
      ],
      secondaryLines: [`P(x) = ${formattedP}`],
      explanation: 'A nonzero constant polynomial has no roots.',
    };
  }

  let zeroMultiplicity = 0;
  const work = [...coeffs];
  while (work.length > 1 && Math.abs(work[0]!) < EPS) {
    work.shift();
    zeroMultiplicity += 1;
  }

  const { ints, scale } = toIntegerCoeffs(work);
  const a0 = ints[0]!;
  const an = ints[ints.length - 1]!;
  const factorP = getIntegerFactors(a0).filter((f) => f !== 0);
  const factorQ = getIntegerFactors(an).filter((f) => f !== 0);
  const cands = generateRationalCandidates(a0, an);

  const tests: CandidateTest[] = cands.map((c) => ({
    display: c.display,
    value: c.value,
    p: c.p,
    q: c.q,
    pr: evaluatePolynomial(work, c.value),
    isRoot: isExactRoot(ints, c.p, c.q),
  }));

  const rootCands = cands.filter((_, i) => tests[i]!.isRoot);
  const actualRoots = [
    ...(zeroMultiplicity > 0 ? ['0'] : []),
    ...rootCands.map((c) => c.display),
  ];
  const actualValues = [
    ...(zeroMultiplicity > 0 ? [0] : []),
    ...rootCands.map((c) => c.value),
  ];

  const factored = factorByRationalRoots(ints, rootCands);
  const multiplicities = [
    ...(zeroMultiplicity > 0 ? [zeroMultiplicity] : []),
    ...factored.multiplicities,
  ];

  const parts: string[] = [];
  if (zeroMultiplicity === 1) parts.push('x');
  else if (zeroMultiplicity > 1) parts.push(`x${powerSuffix(zeroMultiplicity)}`);
  parts.push(...factored.factors);

  const rem = factored.remainingAsc;
  const remClean = [...rem];
  while (remClean.length > 1 && Math.abs(remClean[remClean.length - 1]!) < EPS) {
    remClean.pop();
  }
  const remIsConstOne =
    remClean.length === 1 && Math.abs((remClean[0] ?? 0) - 1) < EPS;
  const remIsConst =
    remClean.length === 1 && Math.abs(remClean[0] ?? 0) > EPS;

  if (!remIsConstOne) {
    if (remIsConst) {
      const lead = remClean[0]!;
      if (Math.abs(lead - 1) > EPS) parts.unshift(formatNum(lead));
    } else if (remClean.length > 1) {
      // Content leading coefficient into first factor if monic preferred
      parts.push(`(${formatPolynomial(remClean)})`);
    }
  }

  const factoredForm = parts.length ? parts.join('') : null;
  const syntheticSteps = showSynthetic ? factored.syntheticSteps : [];

  const steps = [
    `Step 1 — P(x) = ${formattedP}`,
    `Step 2 — Leading aₙ = ${formatNum(an)}; constant a₀ = ${formatNum(a0)}` +
      (scale !== 1 ? ` (integer form scaled ×${formatNum(scale)})` : ''),
    zeroMultiplicity > 0
      ? `Step 3 — Factor x${powerSuffix(zeroMultiplicity)}; apply RRT to ${formatPolynomial(work)}`
      : 'Step 3 — Apply Rational Root Theorem',
    `Step 4 — Factors of |a₀|: ${factorP.join(', ') || '—'}; of |aₙ|: ${factorQ.join(', ') || '—'}`,
    `Step 5 — Possible zeros: ${cands.map((c) => c.display).join(', ') || 'none'}`,
    'Step 6 — Test candidates with exact P(p/q) = 0',
    `Step 7 — Actual rational zeros: ${actualRoots.join(', ') || 'none'}`,
    factoredForm
      ? `Step 8 — Factored form: ${factoredForm}`
      : 'Step 8 — No complete rational factorization',
  ];

  return {
    coeffs,
    integerCoeffs: ints,
    scale,
    formattedP,
    leading: an,
    constant: a0,
    zeroMultiplicity,
    factorP,
    factorQ,
    candidates: cands.map((c) => c.display),
    tests,
    actualRoots,
    actualValues,
    multiplicities,
    factoredForm,
    remainingFormatted: formatPolynomial(remClean),
    syntheticSteps,
    identicallyZero: false,
    constantNonzero: false,
    primaryResult:
      actualRoots.length > 0
        ? `Rational zeros: ${actualRoots.join(', ')}`
        : 'No rational zeros',
    steps,
    secondaryLines: [
      `P(x) = ${formattedP}`,
      `Candidates: ${cands.map((c) => c.display).join(', ') || 'none'}`,
      `Actual: ${actualRoots.join(', ') || 'none'}`,
    ],
    explanation:
      actualRoots.length > 0
        ? `Rational zeros of ${formattedP}: ${actualRoots.join(', ')}`
        : `${formattedP} has no rational zeros`,
  };
}

export function formatResultSummary(
  result: RationalZerosResult,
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

export function coeffLabel(power: number): string {
  const sub = String(power)
    .split('')
    .map(
      (d) =>
        ({
          '0': '₀',
          '1': '₁',
          '2': '₂',
          '3': '₃',
          '4': '₄',
          '5': '₅',
          '6': '₆',
          '7': '₇',
          '8': '₈',
          '9': '₉',
        })[d] ?? d,
    )
    .join('');
  return `a${sub}`;
}

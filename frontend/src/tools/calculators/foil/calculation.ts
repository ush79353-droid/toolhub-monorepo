/**
 * FOIL multiply two binomials — pure engine (no React / I/O / eval).
 */

import { factorTrinomial } from '../factoring-trinomials/calculation';
import {
  DISCLAIMER,
  MODE_LABELS,
  MODEL_NOTE,
  type FoilResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MODE_LABELS };

const EPS = 1e-10;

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

/** Monomial: coefficient × product of var^exp */
export interface Term {
  coeff: number;
  /** sorted variable → exponent (omit 0) */
  vars: Record<string, number>;
}

function varsKey(vars: Record<string, number>): string {
  return Object.keys(vars)
    .sort()
    .filter((v) => vars[v]! !== 0)
    .map((v) => `${v}^${vars[v]}`)
    .join('*');
}

function cloneVars(vars: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const k of Object.keys(vars)) {
    if (vars[k]) out[k] = vars[k]!;
  }
  return out;
}

function multiplyTerms(t1: Term, t2: Term): Term {
  const vars = cloneVars(t1.vars);
  for (const [v, e] of Object.entries(t2.vars)) {
    vars[v] = (vars[v] ?? 0) + e;
  }
  return { coeff: t1.coeff * t2.coeff, vars };
}

function formatVars(vars: Record<string, number>): string {
  const keys = Object.keys(vars)
    .sort()
    .filter((v) => vars[v]! !== 0);
  if (keys.length === 0) return '';
  return keys
    .map((v) => {
      const e = vars[v]!;
      if (e === 1) return v;
      return `${v}${e === 2 ? '²' : e === 3 ? '³' : `^${e}`}`;
    })
    .join('');
}

export function formatTerm(t: Term, first: boolean): string {
  if (Math.abs(t.coeff) < EPS) return '';
  const body = formatVars(t.vars);
  const abs = Math.abs(t.coeff);
  let mid: string;
  if (!body) {
    mid = formatNum(abs);
  } else if (Math.abs(abs - 1) < EPS) {
    mid = body;
  } else {
    mid = `${formatNum(abs)}${body}`;
  }
  if (first) return t.coeff < 0 ? `−${mid}` : mid;
  return t.coeff < 0 ? ` − ${mid}` : ` + ${mid}`;
}

export function formatPolynomialFromTerms(terms: readonly Term[]): string {
  const nonzero = terms.filter((t) => Math.abs(t.coeff) >= EPS);
  if (nonzero.length === 0) return '0';
  return nonzero.map((t, i) => formatTerm(t, i === 0)).join('') || '0';
}

export function combineLikeTerms(terms: readonly Term[]): Term[] {
  const map = new Map<string, Term>();
  for (const t of terms) {
    const key = varsKey(t.vars);
    const existing = map.get(key);
    if (existing) {
      existing.coeff += t.coeff;
    } else {
      map.set(key, { coeff: t.coeff, vars: cloneVars(t.vars) });
    }
  }
  const out = [...map.values()].filter((t) => Math.abs(t.coeff) >= EPS);
  // sort: higher total degree first, then lexicographic
  out.sort((a, b) => {
    const da = Object.values(a.vars).reduce((s, e) => s + e, 0);
    const db = Object.values(b.vars).reduce((s, e) => s + e, 0);
    if (db !== da) return db - da;
    return varsKey(a.vars).localeCompare(varsKey(b.vars));
  });
  return out;
}

function linearTerm(coeff: number, power: 0 | 1): Term {
  return power === 1
    ? { coeff, vars: { x: 1 } }
    : { coeff, vars: {} };
}

export function formatLinearBinomial(a: number, b: number): string {
  return formatPolynomialFromTerms([linearTerm(a, 1), linearTerm(b, 0)]);
}

/**
 * Parse a single monomial like 2x, -3y, x², 4, 2x^2, xy, -x.
 */
export function parseMonomial(raw: string): Term | null {
  let s = raw.replace(/\s+/g, '').replace(/−/g, '-');
  if (!s) return null;

  let sign = 1;
  if (s[0] === '+') s = s.slice(1);
  else if (s[0] === '-') {
    sign = -1;
    s = s.slice(1);
  }
  if (!s) return null;

  // coefficient
  let coeff = 1;
  const numMatch = /^(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?)/.exec(s);
  if (numMatch) {
    const n = parseNumber(numMatch[1]!);
    if (n == null) return null;
    coeff = n;
    s = s.slice(numMatch[1]!.length);
  } else if (s[0] && /[a-zA-Z]/.test(s[0]!)) {
    coeff = 1;
  } else {
    return null;
  }

  const vars: Record<string, number> = {};
  while (s.length > 0) {
    const vm = /^([a-zA-Z])(?:\^(\d+)|([²³]))?/.exec(s);
    if (!vm) return null;
    const name = vm[1]!;
    let exp = 1;
    if (vm[2]) exp = Number(vm[2]);
    else if (vm[3] === '²') exp = 2;
    else if (vm[3] === '³') exp = 3;
    vars[name] = (vars[name] ?? 0) + exp;
    s = s.slice(vm[0].length);
  }

  return { coeff: sign * coeff, vars };
}

/**
 * Split binomial string into exactly two terms (no eval).
 * Accepts optional surrounding parentheses.
 */
export function parseBinomial(raw: string): [Term, Term] | null {
  let s = raw.trim().replace(/−/g, '-');
  if (
    (s.startsWith('(') && s.endsWith(')')) ||
    (s.startsWith('[') && s.endsWith(']'))
  ) {
    s = s.slice(1, -1).trim();
  }
  s = s.replace(/\s+/g, '');
  if (!s) return null;

  // Find split at + or - that is not the leading sign of first term
  const parts: string[] = [];
  let buf = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]!;
    if ((ch === '+' || ch === '-') && i > 0 && buf.length > 0) {
      parts.push(buf);
      buf = ch === '-' ? '-' : '';
      if (ch === '+') {
        // next term starts without forced +
      }
      continue;
    }
    buf += ch;
  }
  if (buf) parts.push(buf);
  if (parts.length !== 2) return null;

  const t1 = parseMonomial(parts[0]!);
  const t2 = parseMonomial(parts[1]!);
  if (!t1 || !t2) return null;
  return [t1, t2];
}

export function foilMultiplyTerms(
  first: Term,
  second: Term,
  third: Term,
  fourth: Term,
): {
  F: Term;
  O: Term;
  I: Term;
  L: Term;
  combined: Term[];
  simplified: Term[];
} {
  // (t0 + t1)(t2 + t3)
  const F = multiplyTerms(first, third);
  const O = multiplyTerms(first, fourth);
  const I = multiplyTerms(second, third);
  const L = multiplyTerms(second, fourth);
  const combined = [F, O, I, L];
  const simplified = combineLikeTerms(combined);
  return { F, O, I, L, combined, simplified };
}

export function multiplyLinearBinomials(
  a: number,
  b: number,
  c: number,
  d: number,
): FoilResult {
  const t0 = linearTerm(a, 1);
  const t1 = linearTerm(b, 0);
  const t2 = linearTerm(c, 1);
  const t3 = linearTerm(d, 0);
  const { F, O, I, L, combined, simplified } = foilMultiplyTerms(
    t0,
    t1,
    t2,
    t3,
  );

  const bin1 = `(${formatLinearBinomial(a, b)})`;
  const bin2 = `(${formatLinearBinomial(c, d)})`;
  const productDisplay = `${bin1}${bin2}`;
  const expanded = formatPolynomialFromTerms(simplified);
  const combinedBeforeSimplify = formatPolynomialFromTerms(combined);

  const expectA = a * c;
  const expectB = a * d + b * c;
  const expectC = b * d;
  const coeffOf = (deg: number) =>
    simplified.find((term) => {
      const keys = Object.keys(term.vars).filter((k) => term.vars[k]);
      if (deg === 0) return keys.length === 0;
      return keys.length === 1 && keys[0] === 'x' && term.vars.x === deg;
    })?.coeff ?? 0;
  const verified =
    Math.abs(coeffOf(2) - expectA) < 1e-8 &&
    Math.abs(coeffOf(1) - expectB) < 1e-8 &&
    Math.abs(coeffOf(0) - expectC) < 1e-8;

  const fStr = formatPolynomialFromTerms([F]);
  const oStr = formatPolynomialFromTerms([O]);
  const iStr = formatPolynomialFromTerms([I]);
  const lStr = formatPolynomialFromTerms([L]);

  const cleanSteps = [
    `Product: ${productDisplay}`,
    `First: (${formatNum(a)}x)(${formatNum(c)}x) = ${fStr}`,
    `Outer: (${formatNum(a)}x)(${formatNum(d)}) = ${oStr}`,
    `Inner: (${formatNum(b)})(${formatNum(c)}x) = ${iStr}`,
    `Last: (${formatNum(b)})(${formatNum(d)}) = ${lStr}`,
    `Combine all four: ${combinedBeforeSimplify}`,
    `Combine like terms: ${expanded}`,
  ];

  return {
    mode: 'linear',
    productDisplay,
    expanded,
    combinedBeforeSimplify,
    breakdown: [
      {
        label: 'First',
        calculation: `${formatNum(a)}x × ${formatNum(c)}x`,
        result: fStr,
      },
      {
        label: 'Outer',
        calculation: `${formatNum(a)}x × ${formatNum(d)}`,
        result: oStr,
      },
      {
        label: 'Inner',
        calculation: `${formatNum(b)} × ${formatNum(c)}x`,
        result: iStr,
      },
      {
        label: 'Last',
        calculation: `${formatNum(b)} × ${formatNum(d)}`,
        result: lStr,
      },
    ],
    verified,
    verificationNote: verified
      ? 'Verified: FOIL expansion matches acx²+(ad+bc)x+bd.'
      : 'Verification residual detected.',
    primaryResult: expanded,
    steps: cleanSteps,
    secondaryLines: [
      `Mode: ${MODE_LABELS.linear}`,
      productDisplay,
      expanded,
    ],
    explanation: `${productDisplay} = ${expanded} by FOIL.`,
  };
}

export function multiplyGeneralBinomials(
  expr1: string,
  expr2: string,
): FoilResult | { error: string } {
  const b1 = parseBinomial(expr1);
  const b2 = parseBinomial(expr2);
  if (!b1) {
    return {
      error:
        'First expression must be a binomial with exactly two terms (e.g. 2x+3y).',
    };
  }
  if (!b2) {
    return {
      error:
        'Second expression must be a binomial with exactly two terms (e.g. 4x−y).',
    };
  }

  const [p, q] = b1;
  const [r, s] = b2;
  const { F, O, I, L, combined, simplified } = foilMultiplyTerms(p, q, r, s);

  const bin1 = `(${formatPolynomialFromTerms([p, q])})`;
  const bin2 = `(${formatPolynomialFromTerms([r, s])})`;
  const productDisplay = `${bin1}${bin2}`;
  const expanded = formatPolynomialFromTerms(simplified);
  const combinedBeforeSimplify = formatPolynomialFromTerms(combined);

  // verify by recomputing
  const again = combineLikeTerms([
    multiplyTerms(p, r),
    multiplyTerms(p, s),
    multiplyTerms(q, r),
    multiplyTerms(q, s),
  ]);
  const verified =
    again.length === simplified.length &&
    again.every((t, i) => {
      const u = simplified[i]!;
      return (
        Math.abs(t.coeff - u.coeff) < 1e-8 &&
        varsKey(t.vars) === varsKey(u.vars)
      );
    });

  const fStr = formatPolynomialFromTerms([F]);
  const oStr = formatPolynomialFromTerms([O]);
  const iStr = formatPolynomialFromTerms([I]);
  const lStr = formatPolynomialFromTerms([L]);
  const fp = formatPolynomialFromTerms([p]);
  const fq = formatPolynomialFromTerms([q]);
  const fr = formatPolynomialFromTerms([r]);
  const fs = formatPolynomialFromTerms([s]);

  return {
    mode: 'general',
    productDisplay,
    expanded,
    combinedBeforeSimplify,
    breakdown: [
      { label: 'First', calculation: `${fp} × ${fr}`, result: fStr },
      { label: 'Outer', calculation: `${fp} × ${fs}`, result: oStr },
      { label: 'Inner', calculation: `${fq} × ${fr}`, result: iStr },
      { label: 'Last', calculation: `${fq} × ${fs}`, result: lStr },
    ],
    verified,
    verificationNote: verified
      ? 'Verified: four FOIL products recombine to the simplified polynomial.'
      : 'Verification residual detected.',
    primaryResult: expanded,
    steps: [
      `Product: ${productDisplay}`,
      `First: ${fp} × ${fr} = ${fStr}`,
      `Outer: ${fp} × ${fs} = ${oStr}`,
      `Inner: ${fq} × ${fr} = ${iStr}`,
      `Last: ${fq} × ${fs} = ${lStr}`,
      `Combine: ${combinedBeforeSimplify}`,
      `Simplify: ${expanded}`,
    ],
    secondaryLines: [productDisplay, expanded],
    explanation: `${productDisplay} = ${expanded} by FOIL.`,
  };
}

export function reverseFoil(
  a: number,
  b: number,
  c: number,
): FoilResult {
  const factored = factorTrinomial(a, b, c, 'auto');
  const poly = factored.polynomial;
  const steps = [
    `Start with ${poly}.`,
    'Reverse FOIL searches for (px+q)(rx+s) with pr=a, qs=c, ps+qr=b.',
    ...factored.steps.slice(0, 6),
    factored.factorable
      ? `Factored form: ${factored.factored}`
      : 'No rational binomial factors found.',
  ];

  return {
    mode: 'reverse',
    productDisplay: poly,
    expanded: factored.factorable ? factored.factored : poly,
    combinedBeforeSimplify: poly,
    breakdown: factored.factorable
      ? [
          {
            label: 'First',
            calculation: 'Recover leading product pr = a',
            result: formatNum(a) + 'x²',
          },
          {
            label: 'Outer',
            calculation: 'Outer + Inner → linear coeff',
            result: formatNum(b) + 'x',
          },
          {
            label: 'Inner',
            calculation: '(paired with Outer in AC/inspection)',
            result: '—',
          },
          {
            label: 'Last',
            calculation: 'Recover constant qs = c',
            result: formatNum(c),
          },
        ]
      : [
          {
            label: 'First',
            calculation: '—',
            result: '—',
          },
          { label: 'Outer', calculation: '—', result: '—' },
          { label: 'Inner', calculation: '—', result: '—' },
          { label: 'Last', calculation: '—', result: '—' },
        ],
    verified: factored.factorable ? factored.verified : false,
    verificationNote: factored.verificationNote,
    primaryResult: factored.factorable
      ? factored.factored
      : 'This trinomial cannot be factored into rational linear binomials.',
    steps,
    secondaryLines: [
      `Mode: ${MODE_LABELS.reverse}`,
      factored.factored,
      `D = ${formatNum(factored.discriminant)}`,
    ],
    explanation: factored.explanation,
    factorable: factored.factorable,
  };
}

export function formatResultSummary(
  result: FoilResult,
  pageUrl: string,
): string {
  return [
    'FOIL Calculator',
    result.productDisplay,
    result.expanded,
    ...result.breakdown.map(
      (r) => `${r.label}: ${r.calculation} = ${r.result}`,
    ),
    ...result.steps,
    pageUrl,
  ].join('\n');
}

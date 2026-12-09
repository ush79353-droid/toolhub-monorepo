/**
 * Univariate polynomial division — parse, long division, synthetic (no React / I/O).
 */

import {
  DISCLAIMER,
  METHOD_LABELS,
  MODEL_NOTE,
  type DivisionMethod,
  type LongDivisionStep,
  type PolynomialDivisionResult,
  type SyntheticDivisionTable,
} from './types';

export { DISCLAIMER, MODEL_NOTE, METHOD_LABELS };

const SNAP = 1e12;
const EPS = 1e-10;
const MAX_DEGREE = 20;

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

const SUPER_TO_DIGIT: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatCoeff(value: number): string {
  const n = snap(value);
  if (Object.is(n, -0) || Math.abs(n) < EPS) return '0';
  const abs = Math.abs(n);
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    return String(Math.round(n));
  }
  return n.toFixed(6).replace(/\.?0+$/, '') || '0';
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

export function trimLeadingZeros(coeffs: readonly number[]): number[] {
  const out = coeffs.map(snap);
  while (out.length > 1 && Math.abs(out[out.length - 1]!) < EPS) out.pop();
  if (out.length === 0 || out.every((c) => Math.abs(c) < EPS)) return [0];
  return out.map((c) => (Math.abs(c) < EPS ? 0 : c));
}

export function getDegree(coeffs: readonly number[]): number {
  const t = trimLeadingZeros(coeffs);
  if (t.length === 1 && Math.abs(t[0]!) < EPS) return -1;
  return t.length - 1;
}

/** Ascending coeffs → descending display. */
export function formatPolynomial(coeffs: readonly number[]): string {
  const trimmed = trimLeadingZeros(coeffs);
  if (trimmed.length === 1 && Math.abs(trimmed[0]!) < EPS) return '0';

  const parts: string[] = [];
  for (let i = trimmed.length - 1; i >= 0; i--) {
    const c = trimmed[i]!;
    if (Math.abs(c) < EPS) continue;
    const abs = Math.abs(c);
    const body = powerSuffix(i);
    let term: string;
    if (i === 0) term = formatCoeff(abs);
    else if (Math.abs(abs - 1) < EPS) term = body;
    else term = `${formatCoeff(abs)}${body}`;
    if (parts.length === 0) parts.push(c < 0 ? `−${term}` : term);
    else parts.push(c < 0 ? `− ${term}` : `+ ${term}`);
  }
  return parts.join(' ') || '0';
}

export function formatMonomial(coeff: number, power: number): string {
  const c = snap(coeff);
  if (Math.abs(c) < EPS) return '0';
  const abs = Math.abs(c);
  const body = powerSuffix(power);
  let term: string;
  if (power === 0) term = formatCoeff(abs);
  else if (Math.abs(abs - 1) < EPS) term = body;
  else term = `${formatCoeff(abs)}${body}`;
  return c < 0 ? `−${term}` : term;
}

function normalizeInput(raw: string): string {
  let s = raw.trim();
  s = s.replace(/−/g, '-').replace(/–/g, '-');
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) =>
    `^${[...m].map((ch) => SUPER_TO_DIGIT[ch] ?? '').join('')}`,
  );
  s = s.replace(/\s+/g, '');
  s = s.replace(/·/g, '*');
  // drop optional * before x
  s = s.replace(/\*+x/gi, 'x');
  return s;
}

/**
 * Parse univariate polynomial in x into ascending coefficients.
 * No eval. Returns null on malformed input.
 */
export function parsePolynomial(raw: string): {
  coeffs: number[];
  error: string | null;
} {
  const s0 = normalizeInput(raw);
  if (!s0) return { coeffs: [], error: 'Enter a polynomial.' };

  // Reject other variables
  if (/[a-wy-zA-WY-Z]/.test(s0.replace(/x/gi, ''))) {
    return { coeffs: [], error: 'Only the variable x is supported.' };
  }

  let s = s0.replace(/X/g, 'x');
  if (s[0] !== '+' && s[0] !== '-') s = `+${s}`;

  const termRe =
    /([+-])(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?)?(?:\*?x(?:\^(\d+))?)?/gi;
  const map = new Map<number, number>();
  let matched = 0;
  let m: RegExpExecArray | null;
  const copy = s;
  while ((m = termRe.exec(copy)) !== null) {
    matched += m[0].length;
    const sign = m[1] === '-' ? -1 : 1;
    const hasX = m[0].toLowerCase().includes('x');
    const power = hasX ? (m[3] != null ? Number(m[3]) : 1) : 0;
    if (!Number.isInteger(power) || power < 0 || power > MAX_DEGREE) {
      return {
        coeffs: [],
        error: `Exponent must be an integer from 0 to ${MAX_DEGREE}.`,
      };
    }
    let coeffAbs: number;
    if (m[2]) {
      const frac = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(m[2]);
      if (frac) {
        const num = Number(frac[1]);
        const den = Number(frac[2]);
        if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) {
          return { coeffs: [], error: 'Invalid coefficient.' };
        }
        coeffAbs = num / den;
      } else {
        coeffAbs = Number(m[2]);
      }
    } else if (hasX) {
      coeffAbs = 1;
    } else {
      return { coeffs: [], error: 'Invalid term in polynomial.' };
    }
    if (!Number.isFinite(coeffAbs)) {
      return { coeffs: [], error: 'Invalid coefficient.' };
    }
    // lone "+" or "-" with nothing
    if (m[0] === '+' || m[0] === '-') {
      return { coeffs: [], error: 'Malformed polynomial expression.' };
    }
    map.set(power, snap((map.get(power) ?? 0) + sign * coeffAbs));
  }

  if (matched !== copy.length || map.size === 0) {
    return { coeffs: [], error: 'Could not parse polynomial. Use forms like 2x^3-5x+6.' };
  }

  const maxPow = Math.max(...map.keys());
  const coeffs = Array.from({ length: maxPow + 1 }, (_, i) => map.get(i) ?? 0);
  return { coeffs: trimLeadingZeros(coeffs), error: null };
}

export function multiplyPolynomials(
  a: readonly number[],
  b: readonly number[],
): number[] {
  if (a.length === 0 || b.length === 0) return [0];
  const out = Array.from({ length: a.length + b.length - 1 }, () => 0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      out[i + j] = snap(out[i + j]! + a[i]! * b[j]!);
    }
  }
  return trimLeadingZeros(out);
}

export function addPolynomials(
  a: readonly number[],
  b: readonly number[],
): number[] {
  const n = Math.max(a.length, b.length);
  const out = Array.from({ length: n }, (_, i) =>
    snap((a[i] ?? 0) + (b[i] ?? 0)),
  );
  return trimLeadingZeros(out);
}

export function subtractPolynomials(
  a: readonly number[],
  b: readonly number[],
): number[] {
  const n = Math.max(a.length, b.length);
  const out = Array.from({ length: n }, (_, i) =>
    snap((a[i] ?? 0) - (b[i] ?? 0)),
  );
  return trimLeadingZeros(out);
}

export function isZeroPolynomial(coeffs: readonly number[]): boolean {
  return trimLeadingZeros(coeffs).every((c) => Math.abs(c) < EPS);
}

/** Linear ax+b → root r = -b/a for synthetic (divisor form x−r after scaling). */
export function linearSyntheticRoot(
  divisor: readonly number[],
): { r: number; scale: number } | null {
  const d = trimLeadingZeros(divisor);
  if (getDegree(d) !== 1) return null;
  const b = d[0] ?? 0;
  const a = d[1] ?? 0;
  if (Math.abs(a) < EPS) return null;
  return { r: snap(-b / a), scale: a };
}

export function performLongDivision(
  dividend: readonly number[],
  divisor: readonly number[],
): {
  quotient: number[];
  remainder: number[];
  steps: LongDivisionStep[];
} {
  const D = trimLeadingZeros(divisor);
  let rem = trimLeadingZeros(dividend);
  const steps: LongDivisionStep[] = [];

  if (isZeroPolynomial(D)) {
    throw new Error('zero divisor');
  }

  const degD = getDegree(D);
  const leadD = D[degD]!;

  steps.push({
    kind: 'divide',
    detail: `Arrange: P(x) = ${formatPolynomial(rem)}, D(x) = ${formatPolynomial(D)}`,
  });

  if (getDegree(rem) < degD) {
    steps.push({
      kind: 'done',
      detail: `deg(P) < deg(D) → Q(x) = 0, R(x) = ${formatPolynomial(rem)}`,
    });
    return { quotient: [0], remainder: rem, steps };
  }

  const qLen = getDegree(rem) - degD + 1;
  const quotient = Array.from({ length: qLen }, () => 0);
  let guard = 0;

  while (getDegree(rem) >= degD && !isZeroPolynomial(rem) && guard < 40) {
    guard += 1;
    const degR = getDegree(rem);
    const leadR = rem[degR]!;
    const qPower = degR - degD;
    const qCoeff = snap(leadR / leadD);
    quotient[qPower] = snap((quotient[qPower] ?? 0) + qCoeff);

    const qTerm = formatMonomial(qCoeff, qPower);
    steps.push({
      kind: 'divide',
      detail: `Divide leading terms: ${formatMonomial(leadR, degR)} ÷ ${formatMonomial(leadD, degD)} = ${qTerm}`,
    });

    const mono = Array.from({ length: qPower + 1 }, () => 0);
    mono[qPower] = qCoeff;
    const product = multiplyPolynomials(D, mono);
    steps.push({
      kind: 'multiply',
      detail: `Multiply: ${qTerm} · (${formatPolynomial(D)}) = ${formatPolynomial(product)}`,
    });

    rem = subtractPolynomials(rem, product);
    steps.push({
      kind: 'subtract',
      detail: `Subtract → ${formatPolynomial(rem)}`,
    });
  }

  steps.push({
    kind: 'done',
    detail: `Quotient Q(x) = ${formatPolynomial(quotient)}; remainder R(x) = ${formatPolynomial(rem)}`,
  });

  return {
    quotient: trimLeadingZeros(quotient),
    remainder: trimLeadingZeros(rem),
    steps,
  };
}

export function performSyntheticDivision(
  dividend: readonly number[],
  divisor: readonly number[],
): {
  quotient: number[];
  remainder: number[];
  table: SyntheticDivisionTable;
  steps: string[];
} | null {
  const root = linearSyntheticRoot(divisor);
  if (!root) return null;

  const { r, scale } = root;
  // Work with monic linear x−r: divide dividend by scale first if needed
  // P / (a(x−r)) = (1/a) * (P / (x−r))
  const P = trimLeadingZeros(dividend);
  const deg = getDegree(P);
  const n = Math.max(deg, 0);
  const coeffsDesc = Array.from({ length: n + 1 }, (_, i) => P[n - i] ?? 0);

  const multiplyRow: (number | null)[] = [null];
  const addRow: number[] = [coeffsDesc[0] ?? 0];
  for (let i = 1; i < coeffsDesc.length; i++) {
    const prod = snap(addRow[i - 1]! * r);
    multiplyRow.push(prod);
    addRow.push(snap((coeffsDesc[i] ?? 0) + prod));
  }

  const remVal = addRow[addRow.length - 1]!;
  // Bottom row without remainder, descending → scale into ascending quotient
  const qDesc = addRow.slice(0, -1).map((c) => snap(c / scale));
  const remainder = [snap(remVal / scale)];
  const quotient: number[] = Array.from({ length: qDesc.length }, () => 0);
  for (let i = 0; i < qDesc.length; i++) {
    const power = qDesc.length - 1 - i;
    quotient[power] = qDesc[i]!;
  }

  const steps = [
    `Linear divisor ${formatPolynomial(divisor)} → synthetic root r = ${formatCoeff(r)} (scale ${formatCoeff(scale)})`,
    `Coefficients (descending): ${coeffsDesc.map(formatCoeff).join(', ')}`,
    `Bring down ${formatCoeff(coeffsDesc[0] ?? 0)}; multiply/add with r = ${formatCoeff(r)}`,
    `Bottom row: ${addRow.map(formatCoeff).join(', ')}`,
    `Quotient coeffs (after ÷ ${formatCoeff(scale)}): ${formatPolynomial(trimLeadingZeros(quotient))}`,
    `Remainder: ${formatPolynomial(trimLeadingZeros(remainder))}`,
  ];

  return {
    quotient: trimLeadingZeros(quotient),
    remainder: trimLeadingZeros(remainder),
    table: {
      r,
      coeffs: coeffsDesc,
      multiplyRow,
      addRow,
    },
    steps,
  };
}

export function verifyDivision(
  dividend: readonly number[],
  divisor: readonly number[],
  quotient: readonly number[],
  remainder: readonly number[],
): boolean {
  const rhs = addPolynomials(
    multiplyPolynomials(divisor, quotient),
    remainder,
  );
  const lhs = trimLeadingZeros(dividend);
  const a = trimLeadingZeros(rhs);
  if (a.length !== lhs.length) return false;
  return a.every((c, i) => Math.abs(c - (lhs[i] ?? 0)) <= 1e-6);
}

export function buildDivisionResult(args: {
  dividend: readonly number[];
  divisor: readonly number[];
  method: DivisionMethod;
}): PolynomialDivisionResult {
  const { dividend, divisor, method } = args;
  const syntheticInfo = linearSyntheticRoot(divisor);
  const syntheticAvailable = syntheticInfo != null;
  const syntheticBlockedReason = syntheticAvailable
    ? null
    : 'Synthetic division is only available for supported linear divisors. Select polynomial long division instead.';

  let useMethod: DivisionMethod = method;
  if (method === 'synthetic' && !syntheticAvailable) {
    useMethod = 'long';
  }

  let quotient: number[];
  let remainder: number[];
  let longSteps: LongDivisionStep[] = [];
  let synthetic: SyntheticDivisionTable | null = null;
  const steps: string[] = [];

  if (useMethod === 'synthetic' && syntheticAvailable) {
    const syn = performSyntheticDivision(dividend, divisor)!;
    quotient = syn.quotient;
    remainder = syn.remainder;
    synthetic = syn.table;
    steps.push(...syn.steps);
    // Also produce long steps for verification narrative
    const long = performLongDivision(dividend, divisor);
    longSteps = long.steps;
  } else {
    const long = performLongDivision(dividend, divisor);
    quotient = long.quotient;
    remainder = long.remainder;
    longSteps = long.steps;
    steps.push(
      `Step 1 — Arrange: P(x) = ${formatPolynomial(dividend)}; D(x) = ${formatPolynomial(divisor)}`,
      ...long.steps.map((s, i) => `Step ${i + 2} — ${s.detail}`),
    );
  }

  const exact = isZeroPolynomial(remainder);
  const dividendFormatted = formatPolynomial(dividend);
  const divisorFormatted = formatPolynomial(divisor);
  const quotientFormatted = formatPolynomial(quotient);
  const remainderFormatted = formatPolynomial(remainder);

  const expression = exact
    ? `${dividendFormatted} ÷ ${divisorFormatted} = ${quotientFormatted}`
    : `(${dividendFormatted})/(${divisorFormatted}) = ${quotientFormatted} + (${remainderFormatted})/(${divisorFormatted})`;

  const verified = verifyDivision(dividend, divisor, quotient, remainder);
  const verificationNote = verified
    ? `Verified: D·Q + R = ${formatPolynomial(addPolynomials(multiplyPolynomials(divisor, quotient), remainder))} matches P.`
    : 'Verification mismatch — check floating-point inputs.';

  steps.push(
    `Final: Q(x) = ${quotientFormatted}; R(x) = ${remainderFormatted}`,
    verificationNote,
  );

  return {
    method: useMethod,
    methodLabel: METHOD_LABELS[useMethod],
    dividendFormatted,
    divisorFormatted,
    quotientFormatted,
    remainderFormatted,
    quotientCoeffs: quotient,
    remainderCoeffs: remainder,
    quotientDegree: getDegree(quotient),
    remainderDegree: getDegree(remainder),
    exact,
    expression,
    primaryResult: expression,
    steps,
    longSteps,
    synthetic,
    verified,
    verificationNote,
    secondaryLines: [
      `P(x) = ${dividendFormatted}`,
      `D(x) = ${divisorFormatted}`,
      `Method: ${METHOD_LABELS[useMethod]}`,
      `Q(x) = ${quotientFormatted}`,
      `R(x) = ${remainderFormatted}`,
      `deg(Q) = ${getDegree(quotient) < 0 ? '−∞ (0)' : getDegree(quotient)}`,
      `deg(R) = ${getDegree(remainder) < 0 ? '−∞ (0)' : getDegree(remainder)}`,
      verificationNote,
    ],
    explanation: expression,
    syntheticAvailable,
    syntheticBlockedReason:
      method === 'synthetic' && !syntheticAvailable
        ? syntheticBlockedReason
        : null,
  };
}

export function formatResultSummary(
  result: PolynomialDivisionResult,
  pageUrl: string,
): string {
  return [
    result.expression,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

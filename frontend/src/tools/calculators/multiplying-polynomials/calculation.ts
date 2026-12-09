/**
 * Multiplying polynomials — convolution engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type MultiplyingPolynomialsResult,
  type ProductTerm,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const SNAP = 1e12;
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

export function formatCoeff(value: number): string {
  if (!Number.isFinite(value)) return '';
  const n = snap(value);
  if (Object.is(n, -0) || n === 0) return '0';
  const abs = Math.abs(n);
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    return String(Math.round(n));
  }
  const fixed = n.toFixed(6).replace(/\.?0+$/, '');
  return fixed || '0';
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

/** Ascending coeffs → simplified descending display string. */
export function formatPolynomial(coeffs: readonly number[]): string {
  const trimmed = trimLeadingZeros(coeffs.map(snap));
  if (trimmed.length === 0 || trimmed.every((c) => c === 0)) return '0';

  const parts: string[] = [];
  for (let i = trimmed.length - 1; i >= 0; i--) {
    const c = trimmed[i]!;
    if (c === 0) continue;
    const abs = Math.abs(c);
    const body = powerSuffix(i);
    let term: string;
    if (i === 0) {
      term = formatCoeff(abs);
    } else if (abs === 1) {
      term = body;
    } else {
      term = `${formatCoeff(abs)}${body}`;
    }
    if (parts.length === 0) {
      parts.push(c < 0 ? `−${term}` : term);
    } else {
      parts.push(c < 0 ? `− ${term}` : `+ ${term}`);
    }
  }
  return parts.join(' ') || '0';
}

/** Compact monomial for step details (no spaces). */
export function formatMonomial(coeff: number, power: number): string {
  const c = snap(coeff);
  if (c === 0) return '0';
  const abs = Math.abs(c);
  const body = powerSuffix(power);
  let term: string;
  if (power === 0) {
    term = formatCoeff(abs);
  } else if (abs === 1) {
    term = body;
  } else {
    term = `${formatCoeff(abs)}${body}`;
  }
  return c < 0 ? `−${term}` : term;
}

export function trimLeadingZeros(coeffs: readonly number[]): number[] {
  const out = coeffs.map(snap);
  while (out.length > 1 && out[out.length - 1] === 0) out.pop();
  if (out.length === 0 || out.every((c) => c === 0)) return [0];
  return out;
}

export function getPolynomialDegree(coeffs: readonly number[]): number {
  const t = trimLeadingZeros(coeffs);
  if (t.length === 1 && t[0] === 0) return -1;
  return t.length - 1;
}

/** Convolution: c[k] = Σ a[i]·b[k−i]. */
export function multiplyPolynomials(
  poly1: readonly number[],
  poly2: readonly number[],
): number[] {
  if (poly1.length === 0 || poly2.length === 0) return [0];
  const result = Array.from(
    { length: poly1.length + poly2.length - 1 },
    () => 0,
  );
  for (let i = 0; i < poly1.length; i++) {
    for (let j = 0; j < poly2.length; j++) {
      result[i + j] = snap(result[i + j]! + poly1[i]! * poly2[j]!);
    }
  }
  return trimLeadingZeros(result);
}

export function collectProductTerms(
  poly1: readonly number[],
  poly2: readonly number[],
): ProductTerm[] {
  const terms: ProductTerm[] = [];
  for (let i = 0; i < poly1.length; i++) {
    const a = snap(poly1[i] ?? 0);
    if (a === 0) continue;
    for (let j = 0; j < poly2.length; j++) {
      const b = snap(poly2[j] ?? 0);
      if (b === 0) continue;
      const coeff = snap(a * b);
      const power = i + j;
      const left = formatMonomial(a, i);
      const right = formatMonomial(b, j);
      const product = formatMonomial(coeff, power);
      terms.push({
        coeff,
        power,
        fromP1Power: i,
        fromP2Power: j,
        detail: `${left} × ${right} = ${product}`,
      });
    }
  }
  return terms;
}

export function formatExpandedExpression(terms: readonly ProductTerm[]): string {
  if (terms.length === 0) return '0';
  const parts: string[] = [];
  for (const t of terms) {
    const mono = formatMonomial(Math.abs(t.coeff), t.power);
    if (parts.length === 0) {
      parts.push(t.coeff < 0 ? `−${mono}` : mono);
    } else {
      parts.push(t.coeff < 0 ? `− ${mono}` : `+ ${mono}`);
    }
  }
  return parts.join(' ') || '0';
}

export function stringsToCoeffs(raw: readonly string[]): {
  coeffs: number[];
  invalidIndex: number | null;
  allBlank: boolean;
} {
  let allBlank = true;
  const coeffs: number[] = [];
  let invalidIndex: number | null = null;
  for (let i = 0; i < raw.length; i++) {
    const s = raw[i] ?? '';
    if (s.trim()) allBlank = false;
    if (!s.trim()) {
      coeffs.push(0);
      continue;
    }
    const n = parseNumber(s);
    if (n == null) {
      invalidIndex = i;
      coeffs.push(0);
    } else {
      coeffs.push(snap(n));
    }
  }
  return { coeffs, invalidIndex, allBlank };
}

export function buildMultiplicationResult(args: {
  coeffsP1: readonly number[];
  coeffsP2: readonly number[];
}): MultiplyingPolynomialsResult {
  const { coeffsP1, coeffsP2 } = args;
  const productTerms = collectProductTerms(coeffsP1, coeffsP2);
  const coeffs = multiplyPolynomials(coeffsP1, coeffsP2);
  const formatted = formatPolynomial(coeffs);
  const formattedP1 = formatPolynomial(coeffsP1);
  const formattedP2 = formatPolynomial(coeffsP2);
  const productDisplay = `(${formattedP1})(${formattedP2})`;
  const expandedBeforeCombine = formatExpandedExpression(productTerms);
  const degree = getPolynomialDegree(coeffs);
  const expression = `P₁(x) × P₂(x) = ${formatted}`;

  const groupNotes: string[] = [];
  for (let k = 0; k < coeffs.length; k++) {
    const matching = productTerms.filter((t) => t.power === k);
    if (matching.length > 1) {
      const sum = matching.map((t) => formatMonomial(t.coeff, k)).join(' + ');
      groupNotes.push(
        `${sum.replace(/ \+ −/g, ' − ')} = ${formatMonomial(coeffs[k]!, k)}`,
      );
    }
  }

  const steps = [
    `Step 1 — Identify: P₁(x) = ${formattedP1}; P₂(x) = ${formattedP2}`,
    `Step 2 — Distribute: multiply every term of P₁ by every term of P₂`,
    `Step 3 — Expand: ${expandedBeforeCombine}`,
    groupNotes.length > 0
      ? `Step 4 — Group like terms: ${groupNotes.join('; ')}`
      : 'Step 4 — Group like terms: each power already appears once',
    `Step 5 — Simplify in descending powers: ${formatted}`,
    `Step 6 — Final answer: ${formatted}`,
  ];

  return {
    coeffs,
    degree,
    formatted,
    formattedP1,
    formattedP2,
    productDisplay,
    expandedBeforeCombine,
    expression,
    secondaryLines: [
      `P₁(x) = ${formattedP1}`,
      `P₂(x) = ${formattedP2}`,
      `Product: ${productDisplay}`,
      `Expanded: ${expandedBeforeCombine}`,
      `Simplified: ${formatted}`,
      degree < 0 ? 'Degree: undefined (zero polynomial)' : `Degree: ${degree}`,
    ],
    steps,
    productTerms,
    explanation: `${productDisplay} = ${formatted}`,
  };
}

export function formatResultSummary(
  result: MultiplyingPolynomialsResult,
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

/** Template like a₃x³+a₂x²+a₁x+a₀ for display. */
export function polynomialTemplate(
  letter: 'a' | 'b',
  degree: number,
): string {
  if (degree < 0) return `${letter}₀`;
  const parts: string[] = [];
  for (let i = degree; i >= 0; i--) {
    const sub = String(i)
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
    const coeff = `${letter}${sub}`;
    if (i === 0) parts.push(coeff);
    else if (i === 1) parts.push(`${coeff}x`);
    else parts.push(`${coeff}${powerSuffix(i)}`);
  }
  return parts.join('+');
}

export function coeffLabel(letter: 'a' | 'b', power: number): string {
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
  return `${letter}${sub}`;
}

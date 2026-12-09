/**
 * Egyptian fractions — greedy BigInt expansion (pure).
 */

import {
  DISCLAIMER,
  MAX_DENOM_DIGITS,
  MAX_TERMS,
  MODEL_NOTE,
  type EgyptianFractionsInput,
  type EgyptianFractionsResult,
  type EgyptianStep,
} from './types';

export { DISCLAIMER, MAX_DENOM_DIGITS, MAX_TERMS, MODEL_NOTE };

export function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function simplify(num: bigint, den: bigint): { n: bigint; d: bigint } {
  if (den < 0n) {
    num = -num;
    den = -den;
  }
  if (num === 0n) return { n: 0n, d: 1n };
  const g = gcd(num, den);
  return { n: num / g, d: den / g };
}

export type ParsePositiveIntOk = { ok: true; value: bigint };
export type ParsePositiveIntErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'negative' | 'zero_den' | 'too_large';
};

export function parseNonNegInt(raw: string): ParsePositiveIntOk | ParsePositiveIntErr {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/[.]/.test(t) || /e/i.test(t)) return { ok: false, reason: 'invalid' };
  if (!/^-?\d+$/.test(t)) return { ok: false, reason: 'invalid' };
  if (t.startsWith('-')) return { ok: false, reason: 'negative' };
  const digits = t.replace(/^0+(?=\d)/, '') || '0';
  if (digits.length > 18) return { ok: false, reason: 'too_large' };
  return { ok: true, value: BigInt(digits) };
}

/** ceil(b/a) for positive a,b: (b + a - 1) / a */
export function ceilDiv(b: bigint, a: bigint): bigint {
  if (a <= 0n) throw new Error('ceilDiv requires positive a');
  return (b + a - 1n) / a;
}

export type GreedyOk = {
  ok: true;
  integerPart: bigint;
  units: bigint[];
  steps: EgyptianStep[];
  simplifiedN: bigint;
  simplifiedD: bigint;
};

export type GreedyErr = {
  ok: false;
  reason: 'limit_terms' | 'limit_denoms' | 'duplicate' | 'zero_den';
};

/**
 * Greedy Egyptian expansion for nonnegative simplified fraction n/d.
 */
export function greedyEgyptian(
  num: bigint,
  den: bigint,
): GreedyOk | GreedyErr {
  if (den === 0n) return { ok: false, reason: 'zero_den' };
  const simp = simplify(num, den);
  if (simp.n < 0n) {
    // Caller should reject negatives; treat as error path
    return { ok: false, reason: 'zero_den' };
  }

  const integerPart = simp.n / simp.d;
  let a = simp.n % simp.d;
  let b = simp.d;
  const units: bigint[] = [];
  const steps: EgyptianStep[] = [];
  const used = new Set<string>();

  while (a > 0n) {
    if (units.length >= MAX_TERMS) {
      return { ok: false, reason: 'limit_terms' };
    }
    const n = ceilDiv(b, a);
    const nStr = n.toString();
    if (nStr.length > MAX_DENOM_DIGITS) {
      return { ok: false, reason: 'limit_denoms' };
    }
    if (used.has(nStr)) {
      return { ok: false, reason: 'duplicate' };
    }
    used.add(nStr);

    // a/b - 1/n = (a*n - b)/(b*n)
    let nextA = a * n - b;
    let nextB = b * n;
    const g = gcd(nextA, nextB);
    nextA /= g;
    nextB /= g;

    steps.push({
      remainingNum: a.toString(),
      remainingDen: b.toString(),
      unitDen: nStr,
      nextNum: nextA.toString(),
      nextDen: nextB.toString(),
      expression: `${a}/${b} = 1/${nStr} + ${nextA}/${nextB}`,
    });

    units.push(n);
    a = nextA;
    b = nextB;
  }

  return {
    ok: true,
    integerPart,
    units,
    steps,
    simplifiedN: simp.n,
    simplifiedD: simp.d,
  };
}

/** Exact sum: integer + Σ 1/u_i as reduced fraction. */
export function sumEgyptian(
  integerPart: bigint,
  units: readonly bigint[],
): { n: bigint; d: bigint } {
  let n = integerPart;
  let d = 1n;
  for (const u of units) {
    // n/d + 1/u = (n*u + d)/(d*u)
    n = n * u + d;
    d = d * u;
    const g = gcd(n, d);
    n /= g;
    d /= g;
  }
  return simplify(n, d);
}

export function verifyEgyptian(
  targetN: bigint,
  targetD: bigint,
  integerPart: bigint,
  units: readonly bigint[],
): boolean {
  const sum = sumEgyptian(integerPart, units);
  const t = simplify(targetN, targetD);
  return sum.n === t.n && sum.d === t.d;
}

function formatFrac(n: bigint, d: bigint): string {
  if (d === 1n) return n.toString();
  return `${n}/${d}`;
}

function formatExpansion(
  integerPart: bigint,
  units: readonly bigint[],
): string {
  const parts: string[] = [];
  if (integerPart > 0n) parts.push(integerPart.toString());
  for (const u of units) parts.push(`1/${u.toString()}`);
  if (!parts.length) return '0';
  return parts.join(' + ');
}

export function buildEgyptianResult(
  num: bigint,
  den: bigint,
): EgyptianFractionsResult | { error: string } {
  const greedy = greedyEgyptian(num, den);
  if (!greedy.ok) {
    if (greedy.reason === 'limit_terms') {
      return {
        error: `Expansion exceeded ${MAX_TERMS} unit fractions — try a simpler fraction.`,
      };
    }
    if (greedy.reason === 'limit_denoms') {
      return {
        error: 'A unit-fraction denominator grew too large for this calculator.',
      };
    }
    if (greedy.reason === 'duplicate') {
      return { error: 'Greedy expansion produced a repeated denominator.' };
    }
    return { error: 'Unable to expand this fraction.' };
  }

  const {
    integerPart,
    units,
    steps: greedySteps,
    simplifiedN,
    simplifiedD,
  } = greedy;

  const verified = verifyEgyptian(simplifiedN, simplifiedD, integerPart, units);
  const reconstructed = sumEgyptian(integerPart, units);
  const originalLabel = formatFrac(num, den);
  const simplifiedLabel = formatFrac(simplifiedN, simplifiedD);
  const expansionLabel = `${simplifiedLabel} = ${formatExpansion(integerPart, units)}`;

  const steps: string[] = [
    `Step 1 — Input: ${originalLabel}`,
    simplifiedN === num && simplifiedD === den
      ? `Step 2 — Already simplified: ${simplifiedLabel}`
      : `Step 2 — Simplify by gcd: ${originalLabel} → ${simplifiedLabel}`,
  ];
  if (integerPart > 0n) {
    steps.push(
      `Step 3 — Integer part: ${integerPart}; remainder ${simplifiedN % simplifiedD}/${simplifiedD}`,
    );
  }
  greedySteps.forEach((s, i) => {
    steps.push(`Step ${steps.length + 1} — ${s.expression}`);
  });
  steps.push(
    verified
      ? `Verification: sum of terms equals ${simplifiedLabel} ✓`
      : 'Verification failed',
  );

  const termCount = units.length + (integerPart > 0n ? 1 : 0);

  return {
    originalLabel,
    simplifiedNum: simplifiedN.toString(),
    simplifiedDen: simplifiedD.toString(),
    simplifiedLabel,
    integerPart: integerPart.toString(),
    unitDenominators: units.map((u) => u.toString()),
    expansionLabel,
    termCount: units.length,
    verified,
    reconstructedLabel: formatFrac(reconstructed.n, reconstructed.d),
    steps,
    greedySteps,
    primaryResult: expansionLabel,
    secondaryLines: [
      `Original: ${originalLabel}`,
      `Simplified: ${simplifiedLabel}`,
      integerPart > 0n ? `Integer part: ${integerPart}` : '',
      `Unit fractions: ${units.length}`,
      `Algorithm: greedy`,
      verified ? 'Verified: exact match' : 'Verification failed',
      `Reconstructed: ${formatFrac(reconstructed.n, reconstructed.d)}`,
    ].filter(Boolean),
    explanation: verified
      ? `Greedy Egyptian expansion of ${simplifiedLabel} uses ${units.length} distinct unit fraction(s)${
          integerPart > 0n ? ` plus integer ${integerPart}` : ''
        }.`
      : 'Expansion could not be verified.',
  };
}

export function formatResultSummary(
  result: EgyptianFractionsResult,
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

export function calculateEgyptianFraction(
  input: EgyptianFractionsInput,
): EgyptianFractionsResult | { error: string } | null {
  const n = parseNonNegInt(input.numerator);
  const d = parseNonNegInt(input.denominator);
  if (!n.ok || !d.ok) return null;
  if (d.value === 0n) return { error: 'Denominator cannot be zero.' };
  return buildEgyptianResult(n.value, d.value);
}

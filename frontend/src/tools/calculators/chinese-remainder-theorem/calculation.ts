/**
 * Chinese Remainder Theorem — pure BigInt engine (classical + generalized).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CrtResult,
  type CrtVerification,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export interface ParsedCongruence {
  a: bigint;
  m: bigint;
}

/** Parse signed integer string (no decimals). */
export function parseInteger(raw: string): bigint | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?\d+$/.test(t)) return null;
  try {
    return BigInt(t);
  } catch {
    return null;
  }
}

export function parsePositiveModulus(raw: string): bigint | null {
  const n = parseInteger(raw);
  if (n == null || n <= 0n) return null;
  return n;
}

/** Canonical remainder in [0, m). */
export function normalizeRemainder(a: bigint, m: bigint): bigint {
  if (m <= 0n) throw new Error('modulus must be positive');
  const r = a % m;
  return r < 0n ? r + m : r;
}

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

export function lcm(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  return (a / gcd(a, b)) * b;
}

/** Extended Euclidean: returns [g, x, y] with ax + by = g. */
export function extendedGcd(
  a: bigint,
  b: bigint,
): { g: bigint; x: bigint; y: bigint } {
  let oldR = a;
  let r = b;
  let oldS = 1n;
  let s = 0n;
  let oldT = 0n;
  let t = 1n;
  while (r !== 0n) {
    const q = oldR / r;
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  return { g: oldR < 0n ? -oldR : oldR, x: oldS, y: oldT };
}

/** Modular inverse of a modulo m, or null if gcd ≠ 1. */
export function modularInverse(a: bigint, m: bigint): bigint | null {
  if (m <= 0n) return null;
  const aa = normalizeRemainder(a, m);
  const { g, x } = extendedGcd(aa, m);
  if (g !== 1n) return null;
  return normalizeRemainder(x, m);
}

export function arePairwiseCoprime(moduli: readonly bigint[]): boolean {
  for (let i = 0; i < moduli.length; i++) {
    for (let j = i + 1; j < moduli.length; j++) {
      if (gcd(moduli[i]!, moduli[j]!) !== 1n) return false;
    }
  }
  return true;
}

export function combineTwo(
  a: bigint,
  m: bigint,
  b: bigint,
  n: bigint,
): { ok: true; x: bigint; mod: bigint } | { ok: false; reason: string } {
  const aa = normalizeRemainder(a, m);
  const bb = normalizeRemainder(b, n);
  const g = gcd(m, n);
  if ((bb - aa) % g !== 0n) {
    return {
      ok: false,
      reason:
        'No solution exists because the congruences are incompatible.',
    };
  }
  const m1 = m / g;
  const n1 = n / g;
  const inv = modularInverse(m1, n1);
  if (inv == null) {
    return { ok: false, reason: 'Unable to combine congruences.' };
  }
  const t = normalizeRemainder(((bb - aa) / g) * inv, n1);
  const x = aa + m * t;
  const mod = m1 * n; // = lcm(m,n)
  return { ok: true, x: normalizeRemainder(x, mod), mod };
}

export function solveClassicalCRT(
  congruences: readonly ParsedCongruence[],
): { x: bigint; M: bigint; Mi: bigint[]; yi: bigint[] } | null {
  let M = 1n;
  for (const c of congruences) M *= c.m;
  const Mi: bigint[] = [];
  const yi: bigint[] = [];
  let sum = 0n;
  for (const c of congruences) {
    const Mi_i = M / c.m;
    const y = modularInverse(Mi_i, c.m);
    if (y == null) return null;
    Mi.push(Mi_i);
    yi.push(y);
    sum += c.a * Mi_i * y;
  }
  return { x: normalizeRemainder(sum, M), M, Mi, yi };
}

export function solveGeneralizedCRT(
  congruences: readonly ParsedCongruence[],
):
  | { ok: true; x: bigint; mod: bigint }
  | { ok: false; reason: string } {
  let x = congruences[0]!.a;
  let mod = congruences[0]!.m;
  for (let i = 1; i < congruences.length; i++) {
    const next = congruences[i]!;
    const combined = combineTwo(x, mod, next.a, next.m);
    if (!combined.ok) return combined;
    x = combined.x;
    mod = combined.mod;
  }
  return { ok: true, x, mod };
}

function verify(
  x: bigint,
  congruences: readonly ParsedCongruence[],
): CrtVerification[] {
  return congruences.map((c, i) => {
    const r = normalizeRemainder(x, c.m);
    return {
      congruence: `x ≡ ${c.a} (mod ${c.m})`,
      remainder: `${x} mod ${c.m} = ${r}`,
      ok: r === c.a,
    };
  });
}

function classicalSteps(
  congruences: readonly ParsedCongruence[],
  solved: { x: bigint; M: bigint; Mi: bigint[]; yi: bigint[] },
): string[] {
  const steps: string[] = [];
  steps.push(
    `Step 1 — Moduli: ${congruences.map((c, i) => `m${i + 1}=${c.m}`).join(', ')}`,
  );
  steps.push(
    `Step 2 — Product M = ${congruences.map((c) => String(c.m)).join(' × ')} = ${solved.M}`,
  );
  steps.push(
    `Step 3 — Partial products: ${solved.Mi.map((Mi, i) => `M${i + 1}=${Mi}`).join(', ')}`,
  );
  for (let i = 0; i < congruences.length; i++) {
    steps.push(
      `Step 4.${i + 1} — Inverse: ${solved.Mi[i]}·y${i + 1} ≡ 1 (mod ${congruences[i]!.m}) → y${i + 1}=${solved.yi[i]}`,
    );
  }
  const terms = congruences
    .map((c, i) => `${c.a}·${solved.Mi[i]}·${solved.yi[i]}`)
    .join(' + ');
  const raw = congruences.reduce(
    (s, c, i) => s + c.a * solved.Mi[i]! * solved.yi[i]!,
    0n,
  );
  steps.push(`Step 5 — x ≡ ${terms} ≡ ${raw} (mod ${solved.M})`);
  steps.push(`Step 6 — Reduce: x ≡ ${solved.x} (mod ${solved.M})`);
  steps.push(
    `Step 7 — General solution: x = ${solved.x} + ${solved.M}k, k ∈ ℤ`,
  );
  return steps;
}

function generalizedSteps(
  congruences: readonly ParsedCongruence[],
  finalX: bigint,
  finalMod: bigint,
): string[] {
  const steps: string[] = [];
  steps.push(
    'Step 1 — Moduli are not pairwise coprime; use generalized CRT (incremental combine).',
  );
  let x = congruences[0]!.a;
  let mod = congruences[0]!.m;
  steps.push(
    `Step 2 — Start with x ≡ ${x} (mod ${mod})`,
  );
  let step = 3;
  for (let i = 1; i < congruences.length; i++) {
    const next = congruences[i]!;
    const g = gcd(mod, next.m);
    steps.push(
      `Step ${step} — Combine with x ≡ ${next.a} (mod ${next.m}): gcd(${mod},${next.m})=${g}, check ${g} | (${next.a}−${x})`,
    );
    step++;
    const combined = combineTwo(x, mod, next.a, next.m);
    if (!combined.ok) {
      steps.push(`Step ${step} — Incompatible: ${combined.reason}`);
      return steps;
    }
    x = combined.x;
    mod = combined.mod;
    steps.push(
      `Step ${step} — Combined: x ≡ ${x} (mod ${mod})`,
    );
    step++;
  }
  steps.push(
    `Step ${step} — Final: x ≡ ${finalX} (mod ${finalMod}); x = ${finalX} + ${finalMod}k, k ∈ ℤ`,
  );
  return steps;
}

export function buildCrtResult(
  congruences: readonly ParsedCongruence[],
): CrtResult {
  const normalized = congruences.map((c) => ({
    a: normalizeRemainder(c.a, c.m),
    m: c.m,
  }));
  const pairwiseCoprime = arePairwiseCoprime(normalized.map((c) => c.m));
  const labels = normalized.map(
    (c) => `x ≡ ${c.a} (mod ${c.m})`,
  );

  if (pairwiseCoprime) {
    const solved = solveClassicalCRT(normalized);
    if (!solved) {
      return incompatibleResult(
        normalized,
        labels,
        'Unable to compute modular inverses for classical CRT.',
        true,
      );
    }
    const verification = verify(solved.x, normalized);
    return {
      method: 'classical',
      compatible: true,
      solution: String(solved.x),
      modulus: String(solved.M),
      primaryResult: `x ≡ ${solved.x} (mod ${solved.M})`,
      generalSolution: `x = ${solved.x} + ${solved.M}k, k ∈ ℤ`,
      pairwiseCoprime: true,
      congruenceCount: normalized.length,
      normalizedCongruences: labels,
      steps: classicalSteps(normalized, solved),
      verification,
      secondaryLines: [
        `Smallest nonnegative solution: ${solved.x}`,
        `Combined modulus: ${solved.M}`,
        `Number of congruences: ${normalized.length}`,
        'System compatibility: Compatible',
        'Method: Classical CRT (pairwise coprime)',
      ],
      explanation:
        'All solutions differ by multiples of the product of the moduli.',
    };
  }

  const gen = solveGeneralizedCRT(normalized);
  if (!gen.ok) {
    return incompatibleResult(normalized, labels, gen.reason, false);
  }
  const verification = verify(gen.x, normalized);
  return {
    method: 'generalized',
    compatible: true,
    solution: String(gen.x),
    modulus: String(gen.mod),
    primaryResult: `x ≡ ${gen.x} (mod ${gen.mod})`,
    generalSolution: `x = ${gen.x} + ${gen.mod}k, k ∈ ℤ`,
    pairwiseCoprime: false,
    congruenceCount: normalized.length,
    normalizedCongruences: labels,
    steps: generalizedSteps(normalized, gen.x, gen.mod),
    verification,
    secondaryLines: [
      `Smallest nonnegative solution: ${gen.x}`,
      `Combined modulus (LCM): ${gen.mod}`,
      `Number of congruences: ${normalized.length}`,
      'System compatibility: Compatible',
      'Method: Generalized CRT',
    ],
    explanation:
      'Moduli are not pairwise coprime; solution is unique modulo the LCM of the moduli.',
  };
}

function incompatibleResult(
  normalized: ParsedCongruence[],
  labels: string[],
  reason: string,
  pairwise: boolean,
): CrtResult {
  return {
    method: pairwise ? 'classical' : 'generalized',
    compatible: false,
    solution: '',
    modulus: '',
    primaryResult: 'No solution',
    generalSolution: '',
    pairwiseCoprime: pairwise,
    congruenceCount: normalized.length,
    normalizedCongruences: labels,
    steps: [
      'Compatibility check failed.',
      reason,
      'For two congruences x≡a (mod m), x≡b (mod n), a solution exists iff gcd(m,n) divides (b−a).',
    ],
    verification: [],
    secondaryLines: [
      `Number of congruences: ${normalized.length}`,
      'System compatibility: Incompatible',
    ],
    explanation: reason,
    incongruentMessage:
      'No solution exists for this system of congruences.',
  };
}

export function formatResultSummary(
  result: CrtResult,
  pageUrl: string,
): string {
  return [
    ...result.normalizedCongruences,
    result.primaryResult,
    result.generalSolution,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

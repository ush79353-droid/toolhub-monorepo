/**
 * Angle cut / knee bracing (Omni Angle Cut Calculator).
 *
 * Outer right triangle: C = √(A² + B²), α = arccos(A/C) = arctan(B/A), β = 90° − α.
 * With plank thickness t (perpendicular distance between parallel long edges):
 *   aₚ = t / sin(α),  bₚ = t / cos(α)
 *   C_A = t / tan(α), C_B = t · tan(α) = t / tan(β)
 *   a = A − aₚ,  b = B − bₚ,  c = C − C_A − C_B
 *
 * Bracing inputs: any three of {A, a, aₚ, B, b, bₚ} plus required t.
 * Source: https://www.omnicalculator.com/construction/angle-cut
 */

import type { AngleCutResult } from './types';

export const SOURCE_NOTE =
  'Omni angle cut: C=√(A²+B²); α=arccos(A/C); β=90°−α; aₚ=t/sin(α); bₚ=t/cos(α); C_A=t/tan(α); C_B=t·tan(α).';

export const DISCLAIMER =
  'Educational knee-brace layout only. Not a structural design or saw-setting manual.';

const TOL = 1e-6;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export type AngleCutDims = {
  A?: number;
  a?: number;
  ag?: number;
  B?: number;
  b?: number;
  bp?: number;
};

function nearlyEqual(x: number, y: number, tol = TOL): boolean {
  return Math.abs(x - y) <= tol * Math.max(1, Math.abs(x), Math.abs(y));
}

/** Expand A = a + aₚ and B = b + bₚ; throw if overdetermined inconsistently. */
export function expandIdentities(d: AngleCutDims): AngleCutDims {
  const out: AngleCutDims = { ...d };

  const expandGroup = (
    outerKey: 'A' | 'B',
    innerKey: 'a' | 'b',
    kneeKey: 'ag' | 'bp',
    label: string,
  ) => {
    const O = out[outerKey];
    const I = out[innerKey];
    const K = out[kneeKey];
    const known = [O, I, K].filter((v) => v !== undefined).length;
    if (known === 0) return;
    if (known === 3) {
      if (!nearlyEqual(O! , I! + K!)) {
        throw new Error(`${label} values are inconsistent (outer ≠ inner + knee).`);
      }
      return;
    }
    if (O === undefined && I !== undefined && K !== undefined) {
      out[outerKey] = I + K;
    } else if (I === undefined && O !== undefined && K !== undefined) {
      out[innerKey] = O - K;
      if (out[innerKey]! <= 0) {
        throw new Error(`${label} inner distance must stay positive.`);
      }
    } else if (K === undefined && O !== undefined && I !== undefined) {
      out[kneeKey] = O - I;
      if (out[kneeKey]! <= 0) {
        throw new Error(`${label} knee side must be positive (outer > inner).`);
      }
    }
  };

  expandGroup('A', 'a', 'ag', 'Vertical (A/a/aₚ)');
  expandGroup('B', 'b', 'bp', 'Horizontal (B/b/bₚ)');
  return out;
}

function finishFromAB(
  t: number,
  A: number,
  B: number,
  calculatedKeys: string[],
): AngleCutResult {
  if (!(A > 0) || !(B > 0) || !(t > 0)) {
    throw new Error('Thickness and outer distances must be positive.');
  }
  const C = Math.sqrt(A * A + B * B);
  const alpha = Math.acos(A / C);
  const beta = Math.PI / 2 - alpha;
  const ag = t / Math.sin(alpha);
  const bp = t / Math.cos(alpha);
  if (!(ag < A) || !(bp < B)) {
    throw new Error(
      'Plank is too thick for these outer distances (inner edge would vanish).',
    );
  }
  const a = A - ag;
  const b = B - bp;
  const CA = t / Math.tan(alpha);
  const CB = t * Math.tan(alpha);
  const c = C - CA - CB;
  if (!(c > 0)) {
    throw new Error('Inner plank length must be positive.');
  }

  const alphaDeg = (alpha * 180) / Math.PI;
  const betaDeg = (beta * 180) / Math.PI;

  return {
    A: round(A, 6),
    a: round(a, 6),
    ag: round(ag, 6),
    B: round(B, 6),
    b: round(b, 6),
    bp: round(bp, 6),
    alphaDeg: round(alphaDeg, 4),
    betaDeg: round(betaDeg, 4),
    C: round(C, 6),
    c: round(c, 6),
    CA: round(CA, 6),
    CB: round(CB, 6),
    calculatedKeys,
    interpretation: `α ≈ ${round(alphaDeg, 2)}° · β ≈ ${round(betaDeg, 2)}° · C ≈ ${round(C, 3)} cm · c ≈ ${round(c, 3)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/**
 * Solve knee-brace dimensions from thickness t and partial bracing lengths.
 */
export function calculateAngleCut(input: {
  thicknessCm: number;
  dims: AngleCutDims;
  providedKeys: string[];
}): AngleCutResult {
  const t = input.thicknessCm;
  if (!(t > 0)) throw new Error('Plank thickness must be positive.');

  if (input.providedKeys.length !== 3) {
    throw new Error('Enter exactly three bracing dimensions.');
  }

  let d = expandIdentities(input.dims);
  const calculated = new Set<string>();

  const markCalc = (key: string, before?: number, after?: number) => {
    if (before === undefined && after !== undefined) calculated.add(key);
  };

  // Re-expand may fill missing; track fills vs provided
  const before = { ...input.dims };
  d = expandIdentities(input.dims);
  markCalc('A', before.A, d.A);
  markCalc('a', before.a, d.a);
  markCalc('ag', before.ag, d.ag);
  markCalc('B', before.B, d.B);
  markCalc('b', before.b, d.b);
  markCalc('bp', before.bp, d.bp);

  // Derive α from knee sides when present
  let alpha: number | undefined;
  if (d.ag !== undefined) {
    if (!(d.ag > t)) throw new Error('Knee side aₚ must be greater than thickness.');
    alpha = Math.asin(t / d.ag);
  }
  if (d.bp !== undefined) {
    if (!(d.bp > t)) throw new Error('Knee side bₚ must be greater than thickness.');
    const a2 = Math.acos(t / d.bp);
    if (alpha === undefined) alpha = a2;
    else if (!nearlyEqual(alpha, a2, 1e-5)) {
      throw new Error('Knee sides aₚ and bₚ imply inconsistent angles.');
    }
  }

  // α from outer or inner legs
  if (d.A !== undefined && d.B !== undefined) {
    const aAB = Math.atan2(d.B, d.A);
    if (alpha === undefined) alpha = aAB;
    else if (!nearlyEqual(alpha, aAB, 1e-5)) {
      throw new Error('Distances are inconsistent with the knee geometry.');
    }
  } else if (d.a !== undefined && d.b !== undefined) {
    const aab = Math.atan2(d.b, d.a);
    if (alpha === undefined) alpha = aab;
    else if (!nearlyEqual(alpha, aab, 1e-5)) {
      throw new Error('Inner distances imply an inconsistent angle.');
    }
  }

  if (alpha === undefined) {
    // Need one vertical + one horizontal scale somehow
    // Try ag + B, ag + b, bp + A, bp + a, A + b, a + B, etc.
    if (d.ag !== undefined && d.B !== undefined) {
      alpha = Math.asin(t / d.ag);
    } else if (d.ag !== undefined && d.b !== undefined) {
      // ag = t/sinα, b = B - t/cosα, B = b + t/cosα
      // A = ag / tan? A = t/tan? Wait A = ag * cosα /? 
      // sinα = t/ag, cosα = sqrt(1-sin²), B = b + t/cosα, A = B / tanα
      alpha = Math.asin(t / d.ag);
    } else if (d.bp !== undefined && d.A !== undefined) {
      alpha = Math.acos(t / d.bp);
    } else if (d.bp !== undefined && d.a !== undefined) {
      alpha = Math.acos(t / d.bp);
    } else if (d.A !== undefined && d.b !== undefined) {
      // iterative / closed form: b = B - t/cosα, B = A tanα, b = A tanα - t/cosα
      // b = A sinα/cosα - t/cosα = (A sinα - t)/cosα
      // b cosα = A sinα - t → A sinα - b cosα = t
      // Solve for α numerically
      alpha = solveAlphaFromAAndBish(d.A, d.b, t, 'b');
    } else if (d.a !== undefined && d.B !== undefined) {
      alpha = solveAlphaFromAAndBish(d.B, d.a, t, 'a');
    } else {
      throw new Error(
        'Underdetermined combination — pick three values that fix the brace scale and angle.',
      );
    }
  }

  if (!(alpha > 0) || !(alpha < Math.PI / 2)) {
    throw new Error('Brace angle must be between 0° and 90°.');
  }

  const ag = t / Math.sin(alpha);
  const bp = t / Math.cos(alpha);

  // Resolve A, B
  let A = d.A;
  let B = d.B;
  if (A === undefined && d.a !== undefined) A = d.a + ag;
  if (B === undefined && d.b !== undefined) B = d.b + bp;
  if (A === undefined && B !== undefined) {
    A = B / Math.tan(alpha);
    calculated.add('A');
  }
  if (B === undefined && A !== undefined) {
    B = A * Math.tan(alpha);
    calculated.add('B');
  }
  if (A === undefined || B === undefined) {
    throw new Error(
      'Underdetermined combination — could not resolve outer distances A and B.',
    );
  }

  // Consistency checks against provided knees/inners
  if (d.ag !== undefined && !nearlyEqual(d.ag, ag, 1e-4)) {
    throw new Error('Provided aₚ does not match thickness and angle.');
  }
  if (d.bp !== undefined && !nearlyEqual(d.bp, bp, 1e-4)) {
    throw new Error('Provided bₚ does not match thickness and angle.');
  }
  if (d.a !== undefined && !nearlyEqual(d.a, A - ag, 1e-4)) {
    throw new Error('Provided inner a does not match the solved geometry.');
  }
  if (d.b !== undefined && !nearlyEqual(d.b, B - bp, 1e-4)) {
    throw new Error('Provided inner b does not match the solved geometry.');
  }

  for (const key of ['a', 'ag', 'b', 'bp', 'A', 'B'] as const) {
    if (before[key] === undefined) calculated.add(key);
  }

  return finishFromAB(t, A, B, [...calculated]);
}

/** Solve A sinα − b cosα = t  or  B cos? variants. */
function solveAlphaFromAAndBish(
  knownOuterOr: number,
  knownInnerCross: number,
  t: number,
  mode: 'a' | 'b',
): number {
  // mode b: A known, b known → A sinα - b cosα = t
  // mode a: B known, a known → B cosα - a sinα = t  (since a = A - t/sinα, A = B/tanα = B cos/sin)
  //   a = B cosα/sinα - t/sinα = (B cosα - t)/sinα
  //   a sinα = B cosα - t → B cosα - a sinα = t
  const f =
    mode === 'b'
      ? (alpha: number) =>
          knownOuterOr * Math.sin(alpha) - knownInnerCross * Math.cos(alpha) - t
      : (alpha: number) =>
          knownOuterOr * Math.cos(alpha) - knownInnerCross * Math.sin(alpha) - t;

  let lo = 1e-6;
  let hi = Math.PI / 2 - 1e-6;
  let flo = f(lo);
  let fhi = f(hi);
  if (flo * fhi > 0) {
    // scan for a sign change
    let found = false;
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const x0 = lo + ((hi - lo) * i) / steps;
      const x1 = lo + ((hi - lo) * (i + 1)) / steps;
      if (f(x0) * f(x1) <= 0) {
        lo = x0;
        hi = x1;
        flo = f(lo);
        fhi = f(hi);
        found = true;
        break;
      }
    }
    if (!found) throw new Error('No valid angle for this combination.');
  }
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    const fm = f(mid);
    if (Math.abs(fm) < 1e-12) return mid;
    if (flo * fm <= 0) {
      hi = mid;
      fhi = fm;
    } else {
      lo = mid;
      flo = fm;
    }
  }
  return 0.5 * (lo + hi);
}

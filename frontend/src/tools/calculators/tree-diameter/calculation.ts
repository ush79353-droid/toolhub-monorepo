import type { TreeDiameterInput, TreeDiameterResult } from './types';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNonNeg(raw: string, label: string, allowEmpty = false): number | null {
  const t = raw.trim();
  if (!t) {
    if (allowEmpty) return null;
    throw new Error(`Enter ${label}.`);
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or a positive number.`);
  }
  return n;
}

/** Omni zeroOrOne(c, bt): under-bark diameter for one stem. */
export function diameterUnderBarkFromCircumference(
  circumference: number,
  barkThickness: number,
): number {
  if (circumference === 0 || circumference / (2 * Math.PI) < barkThickness) {
    return 0;
  }
  return circumference / Math.PI - 2 * barkThickness;
}

/**
 * Omni Tree diameter:
 * d = c/π; DUB = d − 2t
 * multi d = √Σ(ci/π)²
 * multi DUB = √Σ zeroOrOne(ci,t)²  (quadratic; Omni equation text only listed stem 1)
 * https://www.omnicalculator.com/biology/tree-diameter
 */
export function calculateTreeDiameter(
  input: TreeDiameterInput,
): TreeDiameterResult {
  const circumference = parseNonNeg(
    input.circumferenceCm,
    'circumference',
  ) as number;
  const diameterCm = circumference / Math.PI;

  let diameterUnderBarkCm: number | null = null;
  if (input.showBarkSingle) {
    const t = parseNonNeg(input.barkThicknessCm, 'bark thickness', true);
    if (t != null) {
      diameterUnderBarkCm = diameterCm - 2 * t;
    }
  }

  const stems = [
    input.stem1,
    input.stem2,
    input.stem3,
    input.stem4,
    input.stem5,
    input.stem6,
  ].map((s, i) => parseNonNeg(s, `stem ${i + 1} circumference`) as number);

  const multiDiameterCm = Math.sqrt(
    stems.reduce((acc, c) => acc + (c / Math.PI) ** 2, 0),
  );

  let multiDiameterUnderBarkCm: number | null = null;
  if (input.showBarkMulti) {
    const t = parseNonNeg(
      input.barkThicknessMultiCm,
      'multi-stem bark thickness',
      true,
    );
    if (t != null) {
      multiDiameterUnderBarkCm = Math.sqrt(
        stems.reduce(
          (acc, c) => acc + diameterUnderBarkFromCircumference(c, t) ** 2,
          0,
        ),
      );
    }
  }

  return {
    diameterCm: round(diameterCm, 4),
    diameterUnderBarkCm:
      diameterUnderBarkCm == null ? null : round(diameterUnderBarkCm, 4),
    multiDiameterCm: round(multiDiameterCm, 4),
    multiDiameterUnderBarkCm:
      multiDiameterUnderBarkCm == null
        ? null
        : round(multiDiameterUnderBarkCm, 4),
    interpretation: `Single-stem DBH ≈ ${round(diameterCm, 4)} cm; multi-stem equivalent ≈ ${round(multiDiameterCm, 4)} cm.`,
    sourceNote:
      'Omni Tree diameter: d=c/π; multi √Σ(di²); DUB=d−2t; multi DUB via per-stem zeroOrOne then √Σ.',
    disclaimer:
      'Field estimate of diameter at breast height — follow local forestry measurement standards.',
  };
}

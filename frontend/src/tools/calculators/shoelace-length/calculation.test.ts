/**
 * Shoelace Length Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/shoelace-length/calculation.test.ts
 */

import {
  MM_PER_CM,
  MM_PER_INCH,
  calculateDiagonal,
  calculateLacingPathLength,
  calculateRecommendedLaceLength,
  calculateShoelaceLength,
  convertLengthToMm,
  convertMmToLength,
  generateCrissCrossPath,
  generateLadderPath,
  generateOverUnderPath,
  generateStraightBarPath,
} from './calculation';
import { createEmptyInput } from './types';
import { validateShoelaceInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — Criss-cross (N=6, H=5cm, V=2cm, F=30cm) ≈ 88.85 cm
{
  const r = calculateShoelaceLength({
    pattern: 'criss-cross',
    eyeletPairs: 6,
    horizontalMm: 50,
    verticalMm: 20,
    freeEndMm: 300,
  });
  const totalCm = r.totalLengthMm / MM_PER_CM;
  assert(approx(totalCm, 88.851, 0.01), `criss-cross ~88.85 got ${totalCm}`);
  assert(approx(r.lacingPathMm / MM_PER_CM, 58.851, 0.01), 'path ~58.85');
}

// Test 2 — Diagonal
{
  const d = calculateDiagonal(50, 20);
  assert(approx(d, Math.sqrt(2900), 1e-9), 'D=√2900 mm');
  assert(approx(d / 10, 5.38516, 1e-4), 'D≈5.385 cm');
}

// Test 3 — Unit conversion 90 cm → 900 mm
assert(approx(convertLengthToMm(90, 'cm'), 900), '90 cm = 900 mm');

// Test 4 — 90 cm → inches
assert(
  approx(convertMmToLength(900, 'in'), 900 / MM_PER_INCH, 1e-9),
  '90 cm → in',
);
assert(approx(900 / MM_PER_INCH, 35.433, 0.01), '~35.43 in');

// Test 5 — Standard lace recommendation
{
  const rec = calculateRecommendedLaceLength(88.85 * MM_PER_CM);
  assert(rec != null && rec.cm === 90, 'recommend 90 cm');
}

// Test 6 — Straight bar path length = N·H + (N−1)·V
{
  const segs = generateStraightBarPath(6, 50, 20);
  const len = calculateLacingPathLength(segs);
  assert(approx(len, 6 * 50 + 5 * 20), 'straight N*H+(N-1)*V');
  assert(segs.length === 6 + 5, '6 horiz + 5 vert');
}

// Test 7 — Ladder continuity / length = N·H + 2(N−1)·V
{
  const segs = generateLadderPath(6, 50, 20);
  const len = calculateLacingPathLength(segs);
  assert(approx(len, 6 * 50 + 2 * 5 * 20), 'ladder length');
  assert(segs.length === 6 + 10, '6 horiz + 10 vert');
}

// Test 8 — Over-under matches criss-cross projected path
{
  const a = calculateLacingPathLength(generateCrissCrossPath(6, 50, 20));
  const b = calculateLacingPathLength(generateOverUnderPath(6, 50, 20));
  assert(approx(a, b), 'over-under == criss-cross path');
}

// Test 9 — Invalid eyelet count
{
  const input = createEmptyInput();
  input.eyeletPairs = '-2';
  const v = validateShoelaceInputs(input);
  assert(v.result == null && !!v.errors.eyeletPairs, 'neg pairs');
}

// Test 10 — Fractional eyelet pairs
{
  const input = createEmptyInput();
  input.eyeletPairs = '6.5';
  const v = validateShoelaceInputs(input);
  assert(v.result == null && !!v.errors.eyeletPairs, 'fractional pairs');
}

// Test 11 — Negative spacing
{
  const input = createEmptyInput();
  input.horizontalSpacing = '-5';
  const v = validateShoelaceInputs(input);
  assert(v.result == null && !!v.errors.horizontalSpacing, 'neg H');
}

// Test 12 — Zero free-end allowed with warning
{
  const input = createEmptyInput();
  input.freeEndLength = '0';
  const v = validateShoelaceInputs(input);
  assert(v.result != null, 'zero F ok');
  assert(
    v.result!.warnings.some((w) => w.toLowerCase().includes('free-end')),
    'free-end warning',
  );
}

// Default fixture
{
  const v = validateShoelaceInputs(createEmptyInput());
  assert(v.result != null, 'defaults valid');
  assert(v.result!.recommendedStandardCm === 90, 'default → 90 cm lace');
}

{
  const example = calculateShoelaceLength({ ...WORKED_EXAMPLE.inputs });
  assert(
    approx(example.lacingPathMm, WORKED_EXAMPLE.outputs.lacingPathMm),
    'worked path',
  );
  assert(
    approx(example.totalLengthMm, WORKED_EXAMPLE.outputs.totalLengthMm),
    'worked total',
  );
  assert(
    approx(example.diagonalMm, WORKED_EXAMPLE.outputs.diagonalMm),
    'worked diagonal',
  );
  assert(
    example.recommendedStandardCm === WORKED_EXAMPLE.outputs.recommendedStandardCm,
    'worked recommend cm',
  );
  assert(
    example.recommendedStandardMm === WORKED_EXAMPLE.outputs.recommendedStandardMm,
    'worked recommend mm',
  );
}

console.log('shoelace-length calculation.test.ts: ok');

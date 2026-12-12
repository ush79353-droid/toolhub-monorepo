/**
 * Sunglasses Size Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/sunglasses-size/calculation.test.ts
 */

import {
  MM_PER_INCH,
  assessFit,
  calculateEstimatedFrameWidth,
  calculateNominalFrameWidth,
  calculateSunglassesSize,
  compareFrameToFaceWidth,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
} from './calculation';
import { createEmptyInput } from './types';
import { validateSunglassesInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — Face mode defaults
{
  const v = validateSunglassesInputs(createEmptyInput());
  assert(v.result?.mode === 'face', 'face mode');
  assert(v.result?.recommendedSize != null, 'has size');
}

// Test 2 — Frame mode
{
  const input = createEmptyInput();
  input.mode = 'frame';
  input.actualFrameWidth = '140';
  const v = validateSunglassesInputs(input);
  assert(v.result?.mode === 'frame', 'frame mode');
  assert(v.result?.recommendedSize === 'L', '140 → L');
}

// Test 3 — Nominal width 2×52+18 = 122
assert(calculateNominalFrameWidth(52, 18) === 122, 'N=122');

// Test 4 — Actual frame vs face 140−135 = 5
assert(compareFrameToFaceWidth(140, 135) === 5, 'D=5');
assert(
  assessFit(5).toLowerCase().includes('appropriately'),
  'fit ok',
);

// Test 5 — 14 cm → 140 mm
assert(approx(convertLengthToMm(14, 'cm'), 140), '14 cm');

// Test 6 — 1 in → 25.4 mm
assert(approx(convertLengthToMm(1, 'in'), MM_PER_INCH), '1 in');

// Test 7 — Face shape styles
{
  const r = calculateSunglassesSize({
    mode: 'face',
    faceWidthMm: 135,
    faceLengthMm: null,
    templeToTempleMm: 140,
    lensWidthMm: 52,
    bridgeWidthMm: 18,
    templeLengthMm: 140,
    lensHeightMm: null,
    actualFrameWidthMm: null,
    additionalFrameWidthMm: 0,
    faceShape: 'round',
  });
  assert(r != null && r.frameStyles.length > 0, 'round styles');
  assert(
    r!.frameStyles.some((s) => s.toLowerCase().includes('rectang')),
    'rect suggestion',
  );
}

// Test 8 — Negative lens
{
  const input = createEmptyInput();
  input.lensWidth = '-52';
  const v = validateSunglassesInputs(input);
  assert(v.result == null && !!v.errors.lensWidth, 'neg lens');
}

// Test 9 — Missing overall width → nominal not treated as actual
{
  const r = calculateSunglassesSize({
    mode: 'frame',
    faceWidthMm: 135,
    faceLengthMm: null,
    templeToTempleMm: null,
    lensWidthMm: 52,
    bridgeWidthMm: 18,
    templeLengthMm: 140,
    lensHeightMm: null,
    actualFrameWidthMm: null,
    additionalFrameWidthMm: 0,
    faceShape: null,
  });
  assert(r != null, 'result');
  assert(r!.nominalLensBridgeMm === 122, 'nominal');
  assert(r!.actualFrameWidthMm == null, 'no actual');
  assert(
    r!.warnings.some((w) => w.toLowerCase().includes('nominal')),
    'nominal warning',
  );
  assert(r!.widthDifferenceMm == null, 'no D without actual/estimate');
}

// Test 10 — Unit round-trip no drift
{
  const mm = 140;
  const back = convertLength(
    convertLength(convertLength(mm, 'mm', 'cm'), 'cm', 'in'),
    'in',
    'mm',
  );
  assert(approx(back, mm, 1e-9), 'no drift');
}

// Test 11 — Size boundaries
{
  const m = calculateSunglassesSize({
    mode: 'frame',
    faceWidthMm: null,
    faceLengthMm: null,
    templeToTempleMm: null,
    lensWidthMm: null,
    bridgeWidthMm: null,
    templeLengthMm: null,
    lensHeightMm: null,
    actualFrameWidthMm: 135,
    additionalFrameWidthMm: 0,
    faceShape: null,
  });
  assert(m?.recommendedSize === 'M', '135 → M');
}

// Estimated with E
assert(calculateEstimatedFrameWidth(52, 18, 10) === 132, 'F=132');

// cm display
assert(approx(convertMmToLength(140, 'cm'), 14), '140→14 cm');

// WORKED_EXAMPLE matches engine
{
  const r = calculateSunglassesSize({ ...WORKED_EXAMPLE.inputs });
  assert(r != null, 'worked example result');
  assert(
    r!.nominalLensBridgeMm === WORKED_EXAMPLE.outputs.nominalLensBridgeMm,
    'nominal',
  );
  assert(
    r!.recommendedSize === WORKED_EXAMPLE.outputs.recommendedSize,
    'size',
  );
  assert(
    r!.recommendedRangeMm?.min === WORKED_EXAMPLE.outputs.recommendedRangeMm.min &&
      r!.recommendedRangeMm?.max === WORKED_EXAMPLE.outputs.recommendedRangeMm.max,
    'range',
  );
  assert(
    r!.lensWidthSuggestion === WORKED_EXAMPLE.outputs.lensWidthSuggestion,
    'lens suggestion',
  );
  assert(
    r!.bridgeSuggestion === WORKED_EXAMPLE.outputs.bridgeSuggestion,
    'bridge suggestion',
  );
  assert(
    r!.templeSuggestion === WORKED_EXAMPLE.outputs.templeSuggestion,
    'temple suggestion',
  );
  assert(
    JSON.stringify(r!.frameStyles) ===
      JSON.stringify([...WORKED_EXAMPLE.outputs.frameStyles]),
    'styles',
  );
}

console.log('sunglasses-size calculation.test.ts: ok');

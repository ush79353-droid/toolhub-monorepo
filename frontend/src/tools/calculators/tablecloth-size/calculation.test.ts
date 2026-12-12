/**
 * Tablecloth Size Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/tablecloth-size/calculation.test.ts
 */

import {
  MM_PER_CM,
  MM_PER_INCH,
  calculateCutDimensions,
  calculateFloorLengthDrop,
  calculateOvalTablecloth,
  calculateRectangularTablecloth,
  calculateRoundTablecloth,
  calculateSquareTablecloth,
  convertLength,
  convertLengthToMm,
  convertAreaMm2ToUnit,
} from './calculation';
import { createEmptyInput } from './types';
import { validateTableclothInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — Rectangle 180×90 + 20 drop → 220×130 cm
{
  const r = calculateRectangularTablecloth(1800, 900, 200);
  assert(approx(r.lengthMm, 2200), 'Lc=2200');
  assert(approx(r.widthMm, 1300), 'Wc=1300');
}

// Test 2 — Square 100 + 25 → 150
{
  const r = calculateSquareTablecloth(1000, 250);
  assert(approx(r.sideMm, 1500), 'Sc=1500');
}

// Test 3 — Round 120 + 25 → 170
{
  const r = calculateRoundTablecloth(1200, 250);
  assert(approx(r.diameterMm, 1700), 'Dc=1700');
}

// Test 4 — Oval 180×100 + 20 → 220×140
{
  const r = calculateOvalTablecloth(1800, 1000, 200);
  assert(approx(r.lengthMm, 2200), 'oval L');
  assert(approx(r.widthMm, 1400), 'oval W');
}

// Test 5 — Floor drop 75 − 2 = 73 cm
assert(approx(calculateFloorLengthDrop(750, 20), 730), 'D=730');

// Test 6 — Rect area 220×130 cm = 28600 cm²
{
  const r = calculateRectangularTablecloth(1800, 900, 200);
  const cm2 = convertAreaMm2ToUnit(r.areaMm2, 'cm');
  assert(approx(cm2, 28600, 1e-6), `area ${cm2}`);
}

// Test 7 — Round area ~22698 cm²
{
  const r = calculateRoundTablecloth(1200, 250);
  const cm2 = convertAreaMm2ToUnit(r.areaMm2, 'cm');
  assert(approx(cm2, Math.PI * 85 * 85, 1e-6), `round area ${cm2}`);
  assert(approx(cm2, 22698.01, 0.1), '~22698');
}

// Test 8 — 1 in = 25.4 mm
assert(approx(convertLengthToMm(1, 'in'), MM_PER_INCH), '1 in');

// Test 9 — Negative
{
  const input = createEmptyInput();
  input.length = '-180';
  const v = validateTableclothInputs(input);
  assert(v.result == null && !!v.errors.length, 'neg');
}

// Test 10 — Floor-length without height
{
  const input = createEmptyInput();
  input.dropStyle = 'floor-length';
  input.height = '';
  const v = validateTableclothInputs(input);
  assert(v.result == null, 'need height');
}

// Test 11 — Hem 2 cm → cut 224×134 cm
{
  assert(approx(calculateCutDimensions(2200, 20), 2240), 'cut L');
  assert(approx(calculateCutDimensions(1300, 20), 1340), 'cut W');
}

// Test 12 — Unit round-trip
{
  const mm = 1800;
  const back = convertLength(
    convertLength(convertLength(mm, 'mm', 'cm'), 'cm', 'in'),
    'in',
    'mm',
  );
  assert(approx(back, mm, 1e-9), 'no drift');
}

// Default fixture
{
  const v = validateTableclothInputs(createEmptyInput());
  assert(v.result != null, 'defaults');
  assert(approx(v.result!.finishedLengthMm! / MM_PER_CM, 220), '220 cm');
  assert(approx(v.result!.finishedWidthMm! / MM_PER_CM, 130), '130 cm');
}

{
  const example = calculateRectangularTablecloth(
    WORKED_EXAMPLE.inputs.lengthMm,
    WORKED_EXAMPLE.inputs.widthMm,
    WORKED_EXAMPLE.inputs.dropMm,
  );
  assert(approx(example.lengthMm, WORKED_EXAMPLE.outputs.lengthMm), 'worked L');
  assert(approx(example.widthMm, WORKED_EXAMPLE.outputs.widthMm), 'worked W');
  assert(approx(example.areaMm2, WORKED_EXAMPLE.outputs.areaMm2), 'worked area');
}

console.log('tablecloth-size calculation.test.ts: ok');

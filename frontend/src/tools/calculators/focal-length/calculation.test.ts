/**
 * Independent fixtures for Focal Length Calculator.
 * Run: npx tsx src/tools/calculators/focal-length/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  angleOfViewDegrees,
  focalLengthFromDistances,
  focalLengthFromMagnification,
  focalLengthFromSizes,
  formatLengthMm,
  imageDistanceFromFocal,
  magnification,
  mmToUnit,
  sensorDiagonal,
  unitToMm,
} from './calculation';
import { createDefaultInput } from './types';
import {
  evaluateFocalLength,
  validateFocalLengthInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — magnification
{
  approx(magnification(10, 100), 0.1);
}

// TEST 2 — f from m,u
{
  approx(focalLengthFromMagnification(0.1, 1000), 1000 * 0.1 / 1.1, 1e-6);
  approx(focalLengthFromMagnification(0.1, 1000), 90.9091, 1e-3);
  approx(focalLengthFromSizes(100, 10, 1000), 90.9091, 1e-3);
}

// TEST 3 — image distance from f,u
{
  approx(imageDistanceFromFocal(100, 1000), 1000 * 100 / 900, 1e-6);
  approx(imageDistanceFromFocal(100, 1000), 111.1111, 1e-3);
}

// TEST 4 — f from u,v
{
  approx(focalLengthFromDistances(1000, 100), 90.9091, 1e-3);
}

// TEST 5 — full-frame AOV @ 50 mm
{
  const h = angleOfViewDegrees(36, 50);
  const v = angleOfViewDegrees(24, 50);
  const d = angleOfViewDegrees(sensorDiagonal(36, 24), 50);
  approx(h, 39.6, 0.15);
  approx(v, 27.0, 0.15);
  approx(d, 46.8, 0.2);
}

// TEST 6 — units
{
  approx(unitToMm(10, 'mm'), 10);
  approx(unitToMm(1, 'cm'), 10);
  approx(unitToMm(1, 'm'), 1000);
  approx(unitToMm(1, 'in'), 25.4);
  approx(mmToUnit(100, 'in'), 100 / 25.4, 1e-9);
}

// TEST 7 — sensors via evaluate
{
  const input = createDefaultInput();
  input.mode = 'aov-only';
  input.focalLength = '50';
  input.sensorWidth = '36';
  input.sensorHeight = '24';
  const { result } = evaluateFocalLength(input);
  assert.ok(result);
  approx(result!.aovHDeg!, 39.6, 0.15);
}

// TEST 8 — invalid
{
  const blank = createDefaultInput();
  blank.objectSize = '0';
  assert.ok(validateFocalLengthInput(blank).objectSize);
  blank.objectSize = '100';
  blank.mode = 'image-distance';
  blank.focalLength = '100';
  blank.objectDistance = '50';
  assert.ok(validateFocalLengthInput(blank).objectDistance);
  assert.ok(Number.isNaN(imageDistanceFromFocal(100, 50)));
  assert.ok(Number.isNaN(magnification(0, 100)));
}

// TEST 9 — precision path sizes == magnification path
{
  const f1 = focalLengthFromSizes(100, 10, 1000);
  const f2 = focalLengthFromMagnification(0.1, 1000);
  approx(f1, f2, 1e-9);
}

// TEST 10 — mode consistency
{
  const a = createDefaultInput();
  a.mode = 'focal-from-sizes';
  const rA = evaluateFocalLength(a).result!;
  const b = createDefaultInput();
  b.mode = 'focal-from-distances';
  b.objectDistance = '1000';
  b.imageDistance = String(rA.imageDistanceMm);
  const rB = evaluateFocalLength(b).result!;
  approx(rA.focalLengthMm!, rB.focalLengthMm!, 1e-6);
}

{
  const worked = focalLengthFromMagnification(
    WORKED_EXAMPLE.inputs.magnification,
    WORKED_EXAMPLE.inputs.objectDistanceMm,
  );
  assert.ok(Math.abs(worked - WORKED_EXAMPLE.outputs.focalLengthMm) < 1e-6);
  assert.equal(formatLengthMm(worked, 'mm'), WORKED_EXAMPLE.outputs.display);
}

console.log('focal-length calculation.test.ts: ok');

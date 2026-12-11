/**
 * Independent fixtures for Magnification of a Lens Calculator.
 * Run: npx tsx src/tools/calculators/magnification-of-a-lens/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  classifyImageType,
  classifyOrientation,
  classifySize,
  imageDistanceFromFu,
  imageHeightFromM,
  magnificationFromDistances,
  magnificationFromFu,
  magnificationFromHeights,
  mmToUnit,
  unitToMm,
} from './calculation';
import { createDefaultInput } from './types';
import {
  applyMagnificationEdit,
  evaluateMagnificationLens,
  validateMagnificationLensInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — Standard converging: f=50, u=150 → v=75, m=-0.5
{
  const v = imageDistanceFromFu(50, 150)!;
  const m = magnificationFromFu(50, 150)!;
  approx(v, 75, 1e-9);
  approx(m, -0.5, 1e-9);
  assert.equal(classifyImageType(v), 'real');
  assert.equal(classifyOrientation(m), 'inverted');
  assert.equal(classifySize(m), 'reduced');
}

// TEST 2 — Object at 2f: f=50, u=100 → v=100, m=-1
{
  const v = imageDistanceFromFu(50, 100)!;
  const m = magnificationFromFu(50, 100)!;
  approx(v, 100, 1e-9);
  approx(m, -1, 1e-9);
  assert.equal(classifySize(m), 'same-size');
}

// TEST 3 — Same as test 1 beyond 2f (already covered)

// TEST 4 — Inside focal length: f=50, u=25 → v=-50, m=+2
{
  const v = imageDistanceFromFu(50, 25)!;
  const m = magnificationFromFu(50, 25)!;
  approx(v, -50, 1e-9);
  approx(m, 2, 1e-9);
  assert.equal(classifyImageType(v), 'virtual');
  assert.equal(classifyOrientation(m), 'upright');
  assert.equal(classifySize(m), 'enlarged');
}

// TEST 5 — Image height from m
{
  approx(imageHeightFromM(-2, 10), -20, 1e-9);
  assert.equal(classifyOrientation(-2), 'inverted');
}

// TEST 6 — Magnification from heights
{
  approx(magnificationFromHeights(-30, 10), -3, 1e-9);
}

// TEST 7 — Unit conversion equivalence
{
  const fMm = unitToMm(5, 'cm');
  const uMm = unitToMm(0.15, 'm');
  approx(fMm, 50, 1e-9);
  approx(uMm, 150, 1e-9);
  const v = imageDistanceFromFu(fMm, uMm)!;
  approx(v, 75, 1e-9);
  approx(mmToUnit(v, 'cm'), 7.5, 1e-9);
}

// TEST 8 — Diverging lens: f=-50, u=100
{
  const v = imageDistanceFromFu(-50, 100)!;
  const m = magnificationFromDistances(v, 100);
  approx(v, -100 / 3, 1e-6);
  approx(m, 1 / 3, 1e-6);
  assert.equal(classifyImageType(v), 'virtual');
  assert.equal(classifyOrientation(m), 'upright');
  assert.equal(classifySize(m), 'reduced');
}

// TEST 9 — Invalid inputs
{
  assert.equal(imageDistanceFromFu(50, 50), null);
  assert.equal(magnificationFromFu(50, 50), null);

  const bad = validateMagnificationLensInput({
    ...createDefaultInput(),
    focalLength: '0',
    objectDistance: '',
  });
  assert.ok(bad.focalLength);
  assert.ok(bad.objectDistance);

  const evaled = evaluateMagnificationLens({
    ...createDefaultInput(),
    objectDistance: '50',
    focalLength: '50',
    drive: 'f-u',
  });
  assert.equal(evaled.result, null);
}

// TEST 10 — Dynamic evaluate / edits
{
  const r = evaluateMagnificationLens(createDefaultInput());
  assert.ok(r.result);
  approx(r.result!.imageDistanceMm, 75, 1e-6);
  approx(r.result!.magnification, -0.5, 1e-6);
  approx(r.result!.imageHeightMm!, -5, 1e-6);

  let input = createDefaultInput();
  input = applyMagnificationEdit(input, { objectDistance: '100' });
  approx(Number(input.imageDistance), 100, 1e-6);
  approx(Number(input.magnification), -1, 1e-6);
  assert.ok(!Number.isNaN(Number(input.magnification)));
  assert.ok(Number.isFinite(Number(input.imageDistance)));
}

{
  const v = imageDistanceFromFu(
    WORKED_EXAMPLE.inputs.focalLengthMm,
    WORKED_EXAMPLE.inputs.objectDistanceMm,
  );
  const m = magnificationFromFu(
    WORKED_EXAMPLE.inputs.focalLengthMm,
    WORKED_EXAMPLE.inputs.objectDistanceMm,
  );
  assert.ok(v != null);
  assert.ok(m != null);
  assert.equal(v, WORKED_EXAMPLE.outputs.imageDistanceMm);
  assert.equal(m, WORKED_EXAMPLE.outputs.magnification);
  assert.equal(classifyImageType(v), WORKED_EXAMPLE.outputs.imageType);
  assert.equal(classifyOrientation(m), WORKED_EXAMPLE.outputs.orientation);
  assert.equal(classifySize(m), WORKED_EXAMPLE.outputs.sizeClass);
}

console.log('magnification-of-a-lens calculation.test.ts: ok');

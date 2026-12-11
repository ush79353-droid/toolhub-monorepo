/**
 * Independent fixtures for Camera Field of View Calculator.
 * Run: npx tsx src/tools/calculators/camera-fov/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  angleOfViewDegrees,
  buildCameraFovResult,
  cropFactor,
  fieldOfView,
  mmToUnit,
  requiredDistance,
  requiredFocalLength,
  sensorDiagonal,
  unitToMm,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateCameraFov, validateCameraFovInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// Full-frame 50 mm AOV (classic ~46.8° diagonal)
{
  const aovH = angleOfViewDegrees(36, 50);
  const aovV = angleOfViewDegrees(24, 50);
  const diag = sensorDiagonal(36, 24);
  const aovD = angleOfViewDegrees(diag, 50);
  approx(aovH, (2 * Math.atan(36 / 100) * 180) / Math.PI);
  approx(aovV, (2 * Math.atan(24 / 100) * 180) / Math.PI);
  approx(aovD, (2 * Math.atan(diag / 100) * 180) / Math.PI);
  approx(aovH, 39.5978, 1e-3);
  approx(aovV, 26.9913, 1e-3);
  approx(aovD, 46.793, 1e-2);
}

// FOV at 5 m with 50 mm FF: H = 5000 * 36 / 50 = 3600 mm
{
  const d = unitToMm(5, 'm');
  approx(fieldOfView(d, 36, 50), 3600);
  approx(fieldOfView(d, 24, 50), 2400);
  const fovD = fieldOfView(d, sensorDiagonal(36, 24), 50);
  approx(fovD, (d * sensorDiagonal(36, 24)) / 50);
}

// Doubling distance doubles FOV
{
  approx(fieldOfView(10_000, 36, 50), 2 * fieldOfView(5_000, 36, 50));
}

// Longer focal length narrows FOV
{
  assert.ok(fieldOfView(5_000, 36, 100) < fieldOfView(5_000, 36, 50));
}

// Larger sensor widens AOV
{
  assert.ok(angleOfViewDegrees(36, 50) > angleOfViewDegrees(22.3, 50));
}

// Required focal / distance inverses
{
  approx(requiredFocalLength(5_000, 36, 3_600), 50);
  approx(requiredDistance(3_600, 36, 50), 5_000);
}

// Units
{
  approx(unitToMm(1, 'cm'), 10);
  approx(unitToMm(1, 'm'), 1_000);
  approx(unitToMm(1, 'in'), 25.4);
  approx(unitToMm(1, 'ft'), 304.8);
  approx(mmToUnit(1_000, 'm'), 1);
}

// Crop factor FF ≈ 1
{
  approx(cropFactor(sensorDiagonal(36, 24)), 1, 1e-9);
  assert.ok(cropFactor(sensorDiagonal(22.3, 14.9)) > 1.5);
}

// Invalid inputs
{
  const blank = createDefaultInput();
  blank.focalLength = '0';
  assert.ok(validateCameraFovInput(blank).focalLength);
  blank.focalLength = '-10';
  assert.ok(validateCameraFovInput(blank).focalLength);
  blank.focalLength = '50';
  blank.sensorWidth = '0';
  assert.ok(validateCameraFovInput(blank).sensorWidth);
  blank.sensorWidth = '36';
  blank.distance = '-1';
  assert.ok(validateCameraFovInput(blank).distance);
  assert.ok(Number.isNaN(angleOfViewDegrees(36, 0)));
  assert.ok(Number.isNaN(fieldOfView(1000, 36, 0)));
}

// Integration default: FF 50 mm @ 5 m
{
  const { result, errors } = evaluateCameraFov(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.fovHMm!, 3600, 1e-6);
  approx(result!.fovVMm!, 2400, 1e-6);
  approx(result!.aovHDeg, 39.5978, 1e-3);
}

// Distance mode
{
  const input = createDefaultInput();
  input.mode = 'distance';
  input.coverage = '3.6';
  input.coverageUnit = 'm';
  input.coverageAxis = 'horizontal';
  const { result } = evaluateCameraFov(input);
  assert.ok(result);
  approx(result!.requiredDistanceMm!, 5_000, 1e-3);
}

// Focal-length mode
{
  const input = createDefaultInput();
  input.mode = 'focal-length';
  input.distance = '5';
  input.distanceUnit = 'm';
  input.coverage = '3.6';
  input.coverageUnit = 'm';
  input.coverageAxis = 'horizontal';
  const { result } = evaluateCameraFov(input);
  assert.ok(result);
  approx(result!.requiredFocalMm!, 50, 1e-3);
}

{
  const r = buildCameraFovResult(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.sensorDiagonalMm - WORKED_EXAMPLE.outputs.sensorDiagonalMm) < 1e-6);
  assert.ok(Math.abs(r.aovHDeg - WORKED_EXAMPLE.outputs.aovHDeg) < 1e-6);
  assert.ok(Math.abs(r.aovVDeg - WORKED_EXAMPLE.outputs.aovVDeg) < 1e-6);
  assert.ok(Math.abs(r.aovDDeg - WORKED_EXAMPLE.outputs.aovDDeg) < 1e-6);
  assert.equal(r.fovHMm, WORKED_EXAMPLE.outputs.fovHMm);
  assert.equal(r.fovVMm, WORKED_EXAMPLE.outputs.fovVMm);
  assert.ok(Math.abs((r.fovDMm ?? 0) - WORKED_EXAMPLE.outputs.fovDMm) < 1e-6);
  assert.ok(Math.abs(r.cropFactor - WORKED_EXAMPLE.outputs.cropFactor) < 1e-6);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('camera-fov calculation.test.ts: ok');

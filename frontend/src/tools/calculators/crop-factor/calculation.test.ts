/**
 * Independent fixtures for Crop Factor Calculator.
 * Run: npx tsx src/tools/calculators/crop-factor/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  FULL_FRAME_DIAGONAL_MM,
  actualFocalFromEquivalent,
  buildCropFactorResult,
  cropFactorFromDimensions,
  equivalentAperture,
  equivalentFocalLength,
  formatCropFactor,
  horizontalCropFactor,
  sensorDiagonal,
  verticalCropFactor,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateCropFactor, validateCropFactorInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — full frame
{
  approx(sensorDiagonal(36, 24), FULL_FRAME_DIAGONAL_MM);
  approx(FULL_FRAME_DIAGONAL_MM, 43.2666, 1e-3);
  approx(cropFactorFromDimensions(36, 24), 1, 1e-9);
}

// TEST 2 — APS-C Canon ≈ 1.6
{
  approx(cropFactorFromDimensions(22.3, 14.9), 1.6, 0.05);
}

// TEST 3 — APS-C Nikon/Sony ≈ 1.5
{
  approx(cropFactorFromDimensions(23.5, 15.6), 1.5, 0.05);
}

// TEST 4 — MFT ≈ 2.0
{
  approx(cropFactorFromDimensions(17.3, 13), 2.0, 0.05);
}

// TEST 5 — equivalent FL
{
  approx(equivalentFocalLength(50, 1.5), 75);
}

// TEST 6 — reverse
{
  approx(actualFocalFromEquivalent(75, 1.5), 50);
}

// TEST 7 — custom
{
  const cf = cropFactorFromDimensions(20, 15);
  assert.ok(cf > 1 && Number.isFinite(cf));
}

// TEST 8 — diagonal Pythagorean
{
  approx(sensorDiagonal(3, 4), 5);
}

// TEST 9 — horizontal crop
{
  approx(horizontalCropFactor(24), 1.5);
}

// TEST 10 — vertical crop
{
  approx(verticalCropFactor(16), 1.5);
}

// TEST 11 — decimals
{
  approx(equivalentFocalLength(18.5, 1.5), 27.75);
  approx(equivalentAperture(2.8, 1.5), 4.2);
}

// TEST 12 — invalid
{
  const blank = createDefaultInput();
  blank.sensorWidth = '0';
  assert.ok(validateCropFactorInput(blank).sensorWidth);
  blank.sensorWidth = '23.5';
  blank.actualFocal = '-10';
  assert.ok(validateCropFactorInput(blank).actualFocal);
  assert.ok(Number.isNaN(cropFactorFromDimensions(0, 24)));
  assert.ok(Number.isNaN(equivalentFocalLength(50, 0)));
}

// Integration default Nikon APS-C 50 mm
{
  const { result, errors } = evaluateCropFactor(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.cropFactor, 1.5, 0.05);
  approx(result!.equivalentFocalMm, 50 * result!.cropFactor, 1e-6);
}

{
  const worked = buildCropFactorResult({
    widthMm: WORKED_EXAMPLE.inputs.widthMm,
    heightMm: WORKED_EXAMPLE.inputs.heightMm,
    mode: WORKED_EXAMPLE.inputs.mode,
    actualFocalMm: WORKED_EXAMPLE.inputs.actualFocalMm,
    equivalentFocalMm: null,
    aperture: WORKED_EXAMPLE.inputs.aperture,
  });
  assert.ok(
    Math.abs(worked.diagonalMm - WORKED_EXAMPLE.outputs.diagonalMm) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.cropFactor - WORKED_EXAMPLE.outputs.cropFactor) < 1e-6,
  );
  assert.equal(
    formatCropFactor(worked.cropFactor),
    WORKED_EXAMPLE.outputs.cropFactorDisplay,
  );
  assert.ok(
    Math.abs(
      worked.equivalentFocalMm - WORKED_EXAMPLE.outputs.equivalentFocalMm,
    ) < 1e-6,
  );
  assert.ok(worked.equivalentAperture != null);
  assert.ok(
    Math.abs(
      worked.equivalentAperture! - WORKED_EXAMPLE.outputs.equivalentAperture,
    ) < 1e-6,
  );
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('crop-factor calculation.test.ts: ok');

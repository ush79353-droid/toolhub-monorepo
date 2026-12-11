/**
 * Independent fixtures for Aspect Ratio Calculator.
 * Run: npx tsx src/tools/calculators/aspect-ratio/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildAspectRatioFromPixels,
  buildScreenDimensions,
  calculateHeightFromRatio,
  calculateWidthFromRatio,
  decimalAspectRatio,
  detectOrientation,
  gcd,
  simplifyAspectRatio,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateAspectRatio, validateAspectRatioInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-4) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — Full HD
{
  const s = simplifyAspectRatio(1920, 1080);
  assert.equal(s.ratioLabel, '16:9');
  assert.equal(gcd(1920, 1080), 120);
}

// TEST 2 — HD
{
  assert.equal(simplifyAspectRatio(1280, 720).ratioLabel, '16:9');
}

// TEST 3 — Square
{
  assert.equal(simplifyAspectRatio(1080, 1080).ratioLabel, '1:1');
  assert.equal(detectOrientation(1080, 1080), 'square');
}

// TEST 4 — Portrait
{
  assert.equal(simplifyAspectRatio(1080, 1920).ratioLabel, '9:16');
  assert.equal(detectOrientation(1080, 1920), 'portrait');
}

// TEST 5 — Traditional
{
  assert.equal(simplifyAspectRatio(1024, 768).ratioLabel, '4:3');
}

// TEST 6 — Ultrawide 3440×1440 → 43:18
{
  assert.equal(simplifyAspectRatio(3440, 1440).ratioLabel, '43:18');
}

// TEST 7 — Calculate height
{
  approx(calculateHeightFromRatio(1920, 16, 9), 1080);
  const r = buildScreenDimensions({
    ratioWidth: 16,
    ratioHeight: 9,
    knownSide: 'width',
    knownValue: 1920,
  });
  assert.equal(r.height, 1080);
  assert.equal(r.width, 1920);
}

// TEST 8 — Calculate width
{
  approx(calculateWidthFromRatio(1080, 16, 9), 1920);
  const r = buildScreenDimensions({
    ratioWidth: 16,
    ratioHeight: 9,
    knownSide: 'height',
    knownValue: 1080,
  });
  assert.equal(r.width, 1920);
}

// TEST 9 — Decimal ratio
{
  approx(decimalAspectRatio(1920, 1080), 1.7778, 1e-4);
}

// TEST 10 — Invalid inputs
{
  const blank = createDefaultInput();
  blank.pixelWidth = '0';
  assert.ok(validateAspectRatioInput(blank).pixelWidth);

  blank.pixelWidth = '1920';
  blank.pixelHeight = '-10';
  assert.ok(validateAspectRatioInput(blank).pixelHeight);

  blank.mode = 'screen-dimensions';
  blank.ratioWidth = '0';
  blank.ratioHeight = '9';
  blank.knownValue = '1920';
  assert.ok(validateAspectRatioInput(blank).ratioWidth);

  assert.ok(Number.isNaN(calculateHeightFromRatio(1920, 0, 9)));
  assert.ok(Number.isNaN(decimalAspectRatio(1920, 0)));
  assert.equal(gcd(0, 0), 0);
}

// Integration — default evaluate
{
  const { result, errors } = evaluateAspectRatio(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.ratioLabel, '16:9');
  assert.equal(result!.orientation, 'landscape');
}

{
  const r = buildAspectRatioFromPixels(1920, 1080);
  assert.equal(r.closest?.label, '16:9');
}

{
  const example = buildAspectRatioFromPixels(
    WORKED_EXAMPLE.inputs.width,
    WORKED_EXAMPLE.inputs.height,
  );
  assert.equal(example.arWidth, WORKED_EXAMPLE.outputs.arWidth);
  assert.equal(example.arHeight, WORKED_EXAMPLE.outputs.arHeight);
  assert.equal(example.ratioLabel, WORKED_EXAMPLE.outputs.ratioLabel);
  assert.ok(
    Math.abs(example.decimal - WORKED_EXAMPLE.outputs.decimal) < 1e-6,
  );
  assert.equal(example.orientation, WORKED_EXAMPLE.outputs.orientation);
}

console.log('aspect-ratio calculation.test.ts: ok');

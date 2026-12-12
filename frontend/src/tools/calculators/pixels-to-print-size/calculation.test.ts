/**
 * Independent fixtures for Pixels to Print Size Calculator.
 * Run: npx tsx src/tools/calculators/pixels-to-print-size/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPixelsToPrintResult,
  inchesToCm,
  inchesToMm,
  inchesToPixels,
  megapixels,
  pixelRequirements,
  pixelsToInches,
  requiredPpi,
  totalPixels,
} from './calculation';
import { createDefaultInput } from './types';
import {
  applyPixelsToPrintEdit,
  evaluatePixelsToPrint,
  validatePixelsToPrintInput,
} from './validation';
import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-4) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — Standard photo 3000×2000 @ 300
{
  approx(pixelsToInches(3000, 300), 10, 1e-9);
  approx(pixelsToInches(2000, 300), 2000 / 300, 1e-9);
  approx(inchesToCm(10), 25.4, 1e-9);
  approx(inchesToCm(2000 / 300), (2000 / 300) * 2.54, 1e-9);
  assert.equal(totalPixels(3000, 2000), 6_000_000);
  assert.equal(megapixels(3000, 2000), 6);
  assert.equal(simplifyAspectRatio(3000, 2000).ratioLabel, '3:2');
}

// TEST 2 — 150 PPI
{
  approx(pixelsToInches(3000, 150), 20, 1e-9);
  approx(pixelsToInches(2000, 150), 2000 / 150, 1e-9);
}

// TEST 3 — 72 PPI Full HD
{
  approx(pixelsToInches(1920, 72), 1920 / 72, 1e-9);
  approx(pixelsToInches(1080, 72), 15, 1e-9);
}

// TEST 4 — Centimeter conversion 2400×3000 @ 300
{
  const wIn = pixelsToInches(2400, 300);
  const hIn = pixelsToInches(3000, 300);
  approx(inchesToCm(wIn), 20.32, 1e-9);
  approx(inchesToCm(hIn), 25.4, 1e-9);
}

// TEST 5 — Required PPI
{
  approx(requiredPpi(3600, 12), 300, 1e-9);
  approx(requiredPpi(2400, 8), 300, 1e-9);
}

// TEST 6 — Pixel requirements 8×10 @ 300
{
  const req = pixelRequirements(8, 10, 300);
  approx(req.widthPx, 2400, 1e-9);
  approx(req.heightPx, 3000, 1e-9);
  approx(inchesToPixels(8, 300), 2400, 1e-9);
}

// TEST 7 — Megapixels
{
  assert.equal(totalPixels(4000, 3000), 12_000_000);
  assert.equal(megapixels(4000, 3000), 12);
}

// TEST 8 — Unit conversion consistency
{
  const inches = 10;
  approx(inchesToMm(inches), 254, 1e-9);
  approx(inchesToCm(inches) * 10, inchesToMm(inches), 1e-9);
}

// TEST 9 — Invalid inputs
{
  const bad = validatePixelsToPrintInput({
    ...createDefaultInput(),
    widthPx: '0',
    heightPx: '-1',
    ppi: '0',
    ppiPreset: 'custom',
  });
  assert.ok(bad.widthPx);
  assert.ok(bad.heightPx);
  assert.ok(bad.ppi);

  const evaled = evaluatePixelsToPrint({
    ...createDefaultInput(),
    widthPx: '',
  });
  assert.equal(evaled.result, null);
}

// TEST 10 — Dynamic evaluate
{
  const r = evaluatePixelsToPrint(createDefaultInput());
  assert.ok(r.result);
  approx(r.result!.printWidthIn, 10, 1e-6);
  approx(r.result!.printHeightIn, 2000 / 300, 1e-6);
  approx(r.result!.megapixels, 6, 1e-9);
  assert.equal(r.result!.aspectRatioLabel, '3:2');

  let input = createDefaultInput();
  input = applyPixelsToPrintEdit(input, { ppiPreset: '150', ppi: '150' });
  approx(Number(input.printWidth), 20, 1e-6);
  assert.ok(Number.isFinite(Number(input.printHeight)));
  assert.ok(!Number.isNaN(Number(input.printWidth)));
}

{
  const example = buildPixelsToPrintResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.printWidthIn, WORKED_EXAMPLE.outputs.printWidthIn);
  assert.ok(
    Math.abs(example.printHeightIn - WORKED_EXAMPLE.outputs.printHeightIn) < 1e-6,
  );
  assert.equal(example.printWidthCm, WORKED_EXAMPLE.outputs.printWidthCm);
  assert.ok(
    Math.abs(example.printHeightCm - WORKED_EXAMPLE.outputs.printHeightCm) < 1e-6,
  );
  assert.equal(example.totalPixels, WORKED_EXAMPLE.outputs.totalPixels);
  assert.equal(example.megapixels, WORKED_EXAMPLE.outputs.megapixels);
  assert.equal(example.aspectRatioLabel, WORKED_EXAMPLE.outputs.aspectRatioLabel);
  assert.equal(example.qualityBand, WORKED_EXAMPLE.outputs.qualityBand);
}

console.log('pixels-to-print-size calculation.test.ts: ok');

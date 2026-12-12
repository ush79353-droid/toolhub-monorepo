/**
 * Independent fixtures for PPI Calculator.
 * Run: npx tsx src/tools/calculators/ppi/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  CM_PER_INCH,
  axesMatch,
  buildPpiFromDimsResult,
  horizontalPpi,
  megapixels,
  pixelsPerCmFromPpi,
  screenDiagonalPpi,
  totalPixels,
  verticalPpi,
} from './calculation';
import { createDefaultInput } from './types';
import {
  applyPpiEdit,
  evaluatePpi,
  validatePpiInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-4) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — Standard image 3000×2000 over 10×6.6667 in
{
  approx(horizontalPpi(3000, 10), 300, 1e-9);
  approx(verticalPpi(2000, 6.66666666667), 300, 1e-3);
  assert.ok(axesMatch(300, 300));
  assert.equal(totalPixels(3000, 2000), 6_000_000);
  assert.equal(megapixels(3000, 2000), 6);
  assert.equal(simplifyAspectRatio(3000, 2000).ratioLabel, '3:2');
}

// TEST 2 — Low PPI 1920×1080 over 20×11.25
{
  approx(horizontalPpi(1920, 20), 96, 1e-9);
  approx(verticalPpi(1080, 11.25), 96, 1e-9);
}

// TEST 3 — Required pixels 8×10 @ 300
{
  const r = evaluatePpi({
    ...createDefaultInput(),
    mode: 'pixels-from-ppi',
    physicalWidth: '8',
    physicalHeight: '10',
    physicalUnit: 'in',
    ppiPreset: '300',
    ppi: '300',
  });
  assert.ok(r.result);
  assert.equal(r.result!.widthPx, 2400);
  assert.equal(r.result!.heightPx, 3000);
}

// TEST 4 — Screen PPI 1920×1080 @ 24"
{
  const ppi = screenDiagonalPpi(1920, 1080, 24);
  const expected = Math.hypot(1920, 1080) / 24;
  approx(ppi, expected, 1e-9);
  approx(ppi, 91.79, 1e-2);
}

// TEST 5 — Unit conversion
{
  assert.equal(CM_PER_INCH, 2.54);
  approx(pixelsPerCmFromPpi(300), 300 / 2.54, 1e-9);
  approx(pixelsPerCmFromPpi(300), 118.110236, 1e-4);
}

// TEST 6 — Megapixels
{
  assert.equal(totalPixels(4000, 3000), 12_000_000);
  assert.equal(megapixels(4000, 3000), 12);
}

// TEST 7 — Aspect ratio
{
  assert.equal(simplifyAspectRatio(1920, 1080).ratioLabel, '16:9');
}

// TEST 8 — Validation
{
  const bad = validatePpiInput({
    ...createDefaultInput(),
    widthPx: '0',
    physicalWidth: '-1',
    diagonal: '0',
    mode: 'screen-ppi',
  });
  assert.ok(bad.widthPx);
  assert.ok(bad.diagonal);

  const mismatch = evaluatePpi({
    ...createDefaultInput(),
    widthPx: '3000',
    heightPx: '2000',
    physicalWidth: '10',
    physicalHeight: '10',
    mode: 'ppi-from-dims',
  });
  assert.ok(mismatch.result);
  assert.equal(mismatch.result!.axesMatch, false);
  assert.equal(mismatch.result!.effectivePpi, null);
}

// TEST 9 / 10 — Dynamic evaluate
{
  const r = evaluatePpi(createDefaultInput());
  assert.ok(r.result);
  approx(r.result!.ppiX, 300, 1e-3);
  approx(r.result!.ppiY, 300, 1e-3);
  assert.equal(r.result!.axesMatch, true);

  let input = createDefaultInput();
  input = applyPpiEdit(input, { mode: 'screen-ppi', widthPx: '1920', heightPx: '1080', diagonal: '24' });
  const screen = evaluatePpi(input);
  assert.ok(screen.result?.screenPpi);
  approx(screen.result!.screenPpi!, Math.hypot(1920, 1080) / 24, 1e-6);
  assert.ok(Number.isFinite(screen.result!.screenPpi!));
  assert.ok(!Number.isNaN(screen.result!.screenPpi!));
}

{
  const example = buildPpiFromDimsResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.ppiX, WORKED_EXAMPLE.outputs.ppiX);
  assert.equal(example.ppiY, WORKED_EXAMPLE.outputs.ppiY);
  assert.equal(example.effectivePpi, WORKED_EXAMPLE.outputs.effectivePpi);
  assert.equal(example.axesMatch, WORKED_EXAMPLE.outputs.axesMatch);
  assert.equal(example.totalPixels, WORKED_EXAMPLE.outputs.totalPixels);
  assert.equal(example.megapixels, WORKED_EXAMPLE.outputs.megapixels);
  assert.equal(example.aspectRatioLabel, WORKED_EXAMPLE.outputs.aspectRatioLabel);
  assert.ok(
    Math.abs(example.pixelsPerCm! - WORKED_EXAMPLE.outputs.pixelsPerCm) < 1e-6,
  );
  assert.equal(example.densityBand, WORKED_EXAMPLE.outputs.densityBand);
}

console.log('ppi calculation.test.ts: ok');

/**
 * Independent fixtures for Image Ratio Calculator.
 * Run: npx tsx src/tools/calculators/image-ratio/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildImageRatioResult,
  heightFromWidth,
  percentChange,
  ratiosMatch,
  scaleByPercent,
  simplifyAspectRatio,
  solveResize,
  widthFromHeight,
} from './calculation';
import { createDefaultInput } from './types';
import {
  applyImageRatioEdit,
  evaluateImageRatio,
  validateImageRatioInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — 1920 × 1080 → 16:9
{
  const s = simplifyAspectRatio(1920, 1080);
  assert.equal(s.ratioLabel, '16:9');
  assert.equal(s.arWidth, 16);
  assert.equal(s.arHeight, 9);
}

// TEST 2 — 1280 × 720 → 16:9
{
  assert.equal(simplifyAspectRatio(1280, 720).ratioLabel, '16:9');
}

// TEST 3 — 800 × 600 → 4:3
{
  assert.equal(simplifyAspectRatio(800, 600).ratioLabel, '4:3');
}

// TEST 4 — Proportional resize by width
{
  const h2 = heightFromWidth(1920, 1080, 1280);
  approx(h2, 720, 1e-9);
  assert.ok(ratiosMatch(1920, 1080, 1280, h2));
}

// TEST 5 — Height-based resize
{
  const w2 = widthFromHeight(1920, 1080, 720);
  approx(w2, 1280, 1e-9);
}

// TEST 6 — Percentage reduction -20%
{
  const solved = solveResize({
    w1: 1920,
    h1: 1080,
    drive: 'pct',
    pct: -20,
  });
  assert.ok(solved);
  approx(solved!.w2, 1536, 1e-9);
  approx(solved!.h2, 864, 1e-9);
}

// TEST 7 — Percentage increase +50%
{
  const solved = solveResize({
    w1: 1000,
    h1: 500,
    drive: 'pct',
    pct: 50,
  });
  assert.ok(solved);
  approx(solved!.w2, 1500, 1e-9);
  approx(solved!.h2, 750, 1e-9);
  approx(scaleByPercent(1000, 50), 1500, 1e-9);
}

// TEST 8 — Custom / common ratios
{
  assert.equal(simplifyAspectRatio(3000, 2000).ratioLabel, '3:2');
  assert.equal(simplifyAspectRatio(2000, 3000).ratioLabel, '2:3');
  assert.equal(simplifyAspectRatio(2100, 900).ratioLabel, '7:3'); // 21:9 family
  assert.equal(simplifyAspectRatio(21, 9).ratioLabel, '7:3');
  assert.equal(simplifyAspectRatio(1080, 1920).ratioLabel, '9:16');
  assert.equal(simplifyAspectRatio(1200, 1200).ratioLabel, '1:1');
}

// TEST 9 — Invalid inputs
{
  const bad = validateImageRatioInput({
    ...createDefaultInput(),
    w1: '0',
    h1: '-10',
    drive: 'pct',
    pct: '-100',
  });
  assert.ok(bad.w1);
  assert.ok(bad.h1);
  assert.ok(bad.pct);

  const evaled = evaluateImageRatio({
    ...createDefaultInput(),
    w1: '',
  });
  assert.equal(evaled.result, null);
}

// TEST 10 — Dynamic edits without circular inconsistency
{
  let input = createDefaultInput();
  input = applyImageRatioEdit(input, { w2: '1280' });
  assert.equal(input.drive, 'w2');
  approx(Number(input.h2), 720, 1e-6);
  approx(Number(input.pct), percentChange(1920, 1280), 1e-4);

  input = applyImageRatioEdit(input, { pct: '-20' });
  assert.equal(input.drive, 'pct');
  approx(Number(input.w2), 1536, 1e-6);
  approx(Number(input.h2), 864, 1e-6);

  input = applyImageRatioEdit(input, { h2: '720' });
  assert.equal(input.drive, 'h2');
  approx(Number(input.w2), 1280, 1e-6);

  const result = evaluateImageRatio(input).result;
  assert.ok(result);
  assert.equal(result!.originalRatioLabel, '16:9');
  assert.equal(result!.newRatioLabel, '16:9');
  assert.equal(result!.ratioMaintained, true);
  assert.ok(!Number.isNaN(result!.pct));
  assert.ok(Number.isFinite(result!.w2));
}

{
  const example = buildImageRatioResult(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(example.pct - WORKED_EXAMPLE.outputs.pct) < 1e-6);
  assert.ok(
    Math.abs(example.pctWidth - WORKED_EXAMPLE.outputs.pctWidth) < 1e-6,
  );
  assert.ok(
    Math.abs(example.pctHeight - WORKED_EXAMPLE.outputs.pctHeight) < 1e-6,
  );
  assert.equal(
    example.originalRatioLabel,
    WORKED_EXAMPLE.outputs.originalRatioLabel,
  );
  assert.ok(
    Math.abs(
      example.originalDecimal - WORKED_EXAMPLE.outputs.originalDecimal,
    ) < 1e-6,
  );
  assert.equal(example.newRatioLabel, WORKED_EXAMPLE.outputs.newRatioLabel);
  assert.ok(
    Math.abs(example.newDecimal - WORKED_EXAMPLE.outputs.newDecimal) < 1e-6,
  );
  assert.equal(
    example.ratioMaintained,
    WORKED_EXAMPLE.outputs.ratioMaintained,
  );
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('image-ratio calculation.test.ts: ok');

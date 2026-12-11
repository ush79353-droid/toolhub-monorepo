/**
 * Independent fixtures for Contrast Ratio Calculator.
 * Run: npx tsx src/tools/calculators/contrast-ratio/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildContrastResult,
  contrastRatio,
  evaluateWcag,
  formatContrastRatio,
  hexToRgb,
  relativeLuminance,
  rgbToHex,
  srgbChannelToLinear,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateContrastRatio, validateContrastRatioInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — black / white = 21:1
{
  const Lblack = relativeLuminance({ r: 0, g: 0, b: 0 });
  const Lwhite = relativeLuminance({ r: 255, g: 255, b: 255 });
  approx(Lblack, 0);
  approx(Lwhite, 1);
  approx(contrastRatio(Lblack, Lwhite), 21);
  assert.equal(formatContrastRatio(21), '21.00:1');
}

// TEST 2 — white / white = 1:1
{
  approx(contrastRatio(1, 1), 1);
}

// TEST 3 — black / black = 1:1
{
  approx(contrastRatio(0, 0), 1);
}

// TEST 4 — red / white
{
  const Lred = relativeLuminance({ r: 255, g: 0, b: 0 });
  const Lwhite = 1;
  const cr = contrastRatio(Lred, Lwhite);
  approx(Lred, 0.2126, 1e-4);
  approx(cr, (1 + 0.05) / (Lred + 0.05), 1e-6);
  assert.ok(cr > 3 && cr < 5);
}

// TEST 5 — HEX → RGB
{
  assert.deepEqual(hexToRgb('#FF0000'), { r: 255, g: 0, b: 0 });
  assert.deepEqual(hexToRgb('#FFF'), { r: 255, g: 255, b: 255 });
  assert.deepEqual(hexToRgb('000000'), { r: 0, g: 0, b: 0 });
}

// TEST 6 — RGB → HEX
{
  assert.equal(rgbToHex(255, 0, 0), '#FF0000');
  assert.equal(rgbToHex(0, 0, 0), '#000000');
}

// TEST 7 — linear RGB / luminance weights
{
  approx(srgbChannelToLinear(0), 0);
  approx(srgbChannelToLinear(255), 1);
  // low channel uses /12.92 path
  approx(srgbChannelToLinear(10), 10 / 255 / 12.92, 1e-9);
}

// TEST 8 — symmetry
{
  const a = relativeLuminance({ r: 30, g: 144, b: 255 });
  const b = relativeLuminance({ r: 255, g: 255, b: 255 });
  approx(contrastRatio(a, b), contrastRatio(b, a));
}

// TEST 9 — WCAG AA thresholds
{
  assert.equal(evaluateWcag(4.5).aaNormal, true);
  assert.equal(evaluateWcag(4.49).aaNormal, false);
  assert.equal(evaluateWcag(3).aaLarge, true);
  assert.equal(evaluateWcag(2.99).aaLarge, false);
}

// TEST 10 — WCAG AAA
{
  assert.equal(evaluateWcag(7).aaaNormal, true);
  assert.equal(evaluateWcag(6.99).aaaNormal, false);
  assert.equal(evaluateWcag(4.5).aaaLarge, true);
  assert.equal(evaluateWcag(4.49).aaaLarge, false);
}

// TEST 11 — UI 3:1
{
  assert.equal(evaluateWcag(3).aaUi, true);
  assert.equal(evaluateWcag(2.9).aaUi, false);
}

// TEST 12 — invalid inputs
{
  const blank = createDefaultInput();
  blank.color1.hex = '#GG0000';
  blank.color1.r = '';
  blank.color1.g = '';
  blank.color1.b = '';
  assert.ok(validateContrastRatioInput(blank).hex1);

  blank.color1.hex = '';
  blank.color1.r = '300';
  blank.color1.g = '0';
  blank.color1.b = '0';
  assert.ok(validateContrastRatioInput(blank).r1 || validateContrastRatioInput(blank).color1);

  assert.ok(Number.isNaN(contrastRatio(NaN, 1)));
  assert.ok(Number.isNaN(relativeLuminance({ r: -1, g: 0, b: 0 })));
}

// Integration default black on white
{
  const { result, errors } = evaluateContrastRatio(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.contrastRatio, 21);
  assert.equal(result!.passes.aaaNormal, true);
  assert.equal(result!.passes.aaUi, true);
}

{
  const r = buildContrastResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.hex1, WORKED_EXAMPLE.outputs.hex1);
  assert.equal(r.hex2, WORKED_EXAMPLE.outputs.hex2);
  assert.equal(r.luminance1, WORKED_EXAMPLE.outputs.luminance1);
  assert.equal(r.luminance2, WORKED_EXAMPLE.outputs.luminance2);
  assert.equal(r.contrastRatio, WORKED_EXAMPLE.outputs.contrastRatio);
  assert.equal(r.contrastLabel, WORKED_EXAMPLE.outputs.contrastLabel);
  assert.equal(r.passes.aaNormal, WORKED_EXAMPLE.outputs.passes.aaNormal);
  assert.equal(r.passes.aaaNormal, WORKED_EXAMPLE.outputs.passes.aaaNormal);
  assert.equal(r.passes.aaLarge, WORKED_EXAMPLE.outputs.passes.aaLarge);
  assert.equal(r.passes.aaaLarge, WORKED_EXAMPLE.outputs.passes.aaaLarge);
  assert.equal(r.passes.aaUi, WORKED_EXAMPLE.outputs.passes.aaUi);
  assert.equal(r.focusMessage, WORKED_EXAMPLE.outputs.focusMessage);
}

console.log('contrast-ratio calculation.test.ts: ok');

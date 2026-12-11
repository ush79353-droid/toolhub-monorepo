import assert from 'node:assert/strict';
import {
  combinedStageShrinkage,
  convertLength,
  finalFromOriginal,
  formatLength,
  fromCm,
  measureTestTile,
  originalFromFinal,
  roundN,
  toCm,
  volumetricShrinkagePct,
  calculateClayShrinkage,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateClayShrinkage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Example 1 — 20 cm @ 12%
assert.equal(roundN(finalFromOriginal(20, 12), 6), 17.6);
assert.equal(roundN(20 - 17.6, 6), 2.4);

// Example 2 — reverse 15 @ 12%
assert.equal(roundN(originalFromFinal(15, 12), 3), 17.045);

// Example 3 — 20×15×10 @ 10%
{
  const r = calculateClayShrinkage({
    mode: 'originalToFinal',
    lengthCm: 20,
    heightCm: 10,
    widthCm: 15,
    shrinkagePct: 10,
    unit: 'cm',
    clayPreset: 'custom',
    stagesApplied: false,
    combinedFromStages: null,
    testTile: null,
  });
  assert.equal(r.final.length, 18);
  assert.equal(r.final.width, 13.5);
  assert.equal(r.final.height, 9);
  assert.equal(r.originalVolumeCm3, 3000);
  assert.equal(r.finalVolumeCm3, 2187);
  assert.equal(r.volumeReductionCm3, 813);
  assert.equal(roundN(r.volumetricShrinkagePct, 1), 27.1);
}

// Zero shrinkage
{
  const r = calculateClayShrinkage({
    mode: 'originalToFinal',
    lengthCm: 10,
    heightCm: 10,
    widthCm: 10,
    shrinkagePct: 0,
    unit: 'cm',
    clayPreset: 'custom',
    stagesApplied: false,
    combinedFromStages: null,
    testTile: null,
  });
  assert.equal(r.final.length, 10);
  assert.equal(r.volumetricShrinkagePct, 0);
}

// Reverse mode
{
  const r = calculateClayShrinkage({
    mode: 'finalToOriginal',
    lengthCm: 15,
    heightCm: 9,
    widthCm: 12,
    shrinkagePct: 12,
    unit: 'cm',
    clayPreset: 'custom',
    stagesApplied: false,
    combinedFromStages: null,
    testTile: null,
  });
  assert.equal(roundN(r.original.length, 3), 17.045);
  assert.equal(roundN(r.final.length, 2), 15);
}

// Combined stages 6% + 7% → 12.58%
assert.equal(roundN(combinedStageShrinkage(6, 7), 2), 12.58);

// Volumetric formula check
assert.equal(roundN(volumetricShrinkagePct(10), 1), 27.1);

// Unit conversions
assert.equal(toCm(10, 'mm'), 1);
assert.equal(toCm(1, 'm'), 100);
assert.equal(toCm(1, 'in'), 2.54);
assert.equal(toCm(1, 'ft'), 30.48);
assert.equal(fromCm(2.54, 'in'), 1);
assert.equal(roundN(convertLength(10, 'cm', 'mm'), 6), 100);
assert.equal(roundN(convertLength(1, 'ft', 'in'), 6), 12);

// Near 100%
assert.equal(roundN(finalFromOriginal(100, 99), 6), 1);

// Test tile
{
  const t = measureTestTile({
    original: 100,
    dried: 94,
    fired: 87.42,
  });
  assert.equal(roundN(t.dryingShrinkagePct, 2), 6);
  assert.equal(roundN(t.firingShrinkagePct, 2), 7);
  assert.equal(roundN(t.totalShrinkagePct, 2), 12.58);
}

// Expansion note
{
  const t = measureTestTile({
    original: 100,
    dried: 105,
    fired: 110,
  });
  assert.ok(t.notes.length >= 1);
  assert.ok(t.dryingShrinkagePct < 0);
}

// Validation — empty
{
  const blank = createEmptyInput();
  blank.length = '';
  const { result, errors } = evaluateClayShrinkage(blank);
  assert.equal(result, null);
  assert.ok(errors.length);
}

// Validation — negative
{
  const input = createEmptyInput();
  input.length = '-5';
  const { result, errors } = evaluateClayShrinkage(input);
  assert.equal(result, null);
  assert.ok(errors.length);
}

// Validation — bad pct
{
  const input = createEmptyInput();
  input.shrinkagePct = '100';
  const { result, errors } = evaluateClayShrinkage(input);
  assert.equal(result, null);
  assert.ok(errors.shrinkagePct);
}

// Validation — zero dim
{
  const input = createEmptyInput();
  input.length = '0';
  const { result, errors } = evaluateClayShrinkage(input);
  assert.equal(result, null);
  assert.ok(errors.length);
}

// Happy path evaluate example 1
{
  const input = createEmptyInput();
  input.length = '20';
  input.height = '10';
  input.width = '15';
  input.shrinkagePct = '12';
  const { result, errors } = evaluateClayShrinkage(input);
  assert.equal(errors.length, undefined);
  assert.ok(result);
  assert.equal(roundN(result!.final.length, 1), 17.6);
}

// Stages path
{
  const input = createEmptyInput();
  input.useCombinedStages = true;
  input.dryingPct = '6';
  input.firingPct = '7';
  const { result } = evaluateClayShrinkage(input);
  assert.ok(result);
  assert.equal(roundN(result!.linearShrinkagePct, 2), 12.58);
  assert.equal(result!.stagesApplied, true);
}

// formatLength
assert.equal(formatLength(17.6, 'cm', 1), '17.6 cm');

{
  const example = calculateClayShrinkage({
    mode: WORKED_EXAMPLE.inputs.mode,
    lengthCm: WORKED_EXAMPLE.inputs.lengthCm,
    heightCm: WORKED_EXAMPLE.inputs.heightCm,
    widthCm: WORKED_EXAMPLE.inputs.widthCm,
    shrinkagePct: WORKED_EXAMPLE.inputs.shrinkagePct,
    unit: WORKED_EXAMPLE.inputs.unit,
    clayPreset: WORKED_EXAMPLE.inputs.clayPreset,
    stagesApplied: WORKED_EXAMPLE.inputs.stagesApplied,
    combinedFromStages: WORKED_EXAMPLE.inputs.combinedFromStages,
    testTile: WORKED_EXAMPLE.inputs.testTile,
  });
  assert.equal(example.final.length, WORKED_EXAMPLE.outputs.final.length);
  assert.equal(example.final.height, WORKED_EXAMPLE.outputs.final.height);
  assert.ok(
    Math.abs(example.final.width - WORKED_EXAMPLE.outputs.final.width) < 1e-6,
  );
  assert.equal(example.originalVolumeCm3, WORKED_EXAMPLE.outputs.originalVolumeCm3);
  assert.equal(example.finalVolumeCm3, WORKED_EXAMPLE.outputs.finalVolumeCm3);
  assert.equal(example.volumeReductionCm3, WORKED_EXAMPLE.outputs.volumeReductionCm3);
  assert.ok(
    Math.abs(
      example.volumetricShrinkagePct - WORKED_EXAMPLE.outputs.volumetricShrinkagePct,
    ) < 1e-6,
  );
}

console.log('clay-shrinkage calculation.test.ts: ok');

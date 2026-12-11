import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGrout } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function round4(n: number): number {
  return Math.round(n * 1e4) / 1e4;
}

describe('grout', () => {
  it('2×1 m with 30×30 cm tiles, 3 mm gap, 10 mm depth', () => {
    const r = calculateGrout({
      lengthM: 2,
      widthM: 1,
      tileLengthCm: 30,
      tileWidthCm: 30,
      gapWidthMm: 3,
      gapDepthMm: 10,
    });
    // R = 900 / (30.3^2)
    const R = 900 / (30.3 * 30.3);
    const expectedVol = 2 * (1 - R) * 10_000 * 1;
    assert.ok(Math.abs(r.ratioR - R) < 1e-9);
    // Engine rounds volume to 4 dp for display.
    assert.ok(Math.abs(r.volumeCm3 - round4(expectedVol)) < 1e-9);
    const wet = (r.volumeCm3 / 1e6) * 1600;
    const dry = wet * 0.5;
    assert.ok(Math.abs(r.dryWeightKg - round4(dry)) < 1e-9);
    assert.equal(r.bagsNeeded, Math.ceil(dry - 1e-12));
  });

  it('zero gap → zero grout volume', () => {
    const r = calculateGrout({
      lengthM: 1,
      widthM: 1,
      tileLengthCm: 20,
      tileWidthCm: 20,
      gapWidthMm: 0,
      gapDepthMm: 5,
    });
    assert.ok(Math.abs(r.volumeCm3) < 1e-12);
    assert.equal(r.bagsNeeded, 0);
  });

  it('rejects non-positive tile', () => {
    assert.throws(() =>
      calculateGrout({
        lengthM: 1,
        widthM: 1,
        tileLengthCm: 0,
        tileWidthCm: 20,
        gapWidthMm: 2,
        gapDepthMm: 5,
      }),
    );
  });
});

{
  const example = calculateGrout({
    lengthM: WORKED_EXAMPLE.inputs.lengthM,
    widthM: WORKED_EXAMPLE.inputs.widthM,
    tileLengthCm: WORKED_EXAMPLE.inputs.tileLengthCm,
    tileWidthCm: WORKED_EXAMPLE.inputs.tileWidthCm,
    gapWidthMm: WORKED_EXAMPLE.inputs.gapWidthMm,
    gapDepthMm: WORKED_EXAMPLE.inputs.gapDepthMm,
  });
  assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(example.tileAreaCm2, WORKED_EXAMPLE.outputs.tileAreaCm2);
  assert.ok(Math.abs(example.ratioR - WORKED_EXAMPLE.outputs.ratioR) < 1e-6);
  assert.ok(Math.abs(example.groutAreaM2 - WORKED_EXAMPLE.outputs.groutAreaM2) < 1e-6);
  assert.ok(Math.abs(example.volumeCm3 - WORKED_EXAMPLE.outputs.volumeCm3) < 1e-6);
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.equal(example.dryMaterialPct, WORKED_EXAMPLE.outputs.dryMaterialPct);
  assert.ok(Math.abs(example.wetWeightKg - WORKED_EXAMPLE.outputs.wetWeightKg) < 1e-6);
  assert.ok(Math.abs(example.dryWeightKg - WORKED_EXAMPLE.outputs.dryWeightKg) < 1e-6);
  assert.equal(example.weightPerBagKg, WORKED_EXAMPLE.outputs.weightPerBagKg);
  assert.equal(example.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('grout/calculation.test.ts: ok');

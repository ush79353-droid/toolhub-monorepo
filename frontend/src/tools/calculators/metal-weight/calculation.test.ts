import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMetalWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('metal-weight', () => {
  it('steel plate 1×0.5×0.01 m → 39.3 kg', () => {
    const r = calculateMetalWeight({
      densityKgM3: 7860,
      shape: 'rectangular',
      lengthM: 1,
      widthM: 0.5,
      thicknessM: 0.01,
      diameterM: null,
      outerDiameterM: null,
      wallThicknessM: null,
      quantity: 1,
    });
    assert.equal(r.volumePerPieceM3, 0.005);
    assert.equal(r.totalWeightKg, 39.3);
  });

  it('aluminum wire radius 0.04 m length 5 m ≈ 67.86 kg (π exact)', () => {
    const r = calculateMetalWeight({
      densityKgM3: 2700,
      shape: 'wire',
      lengthM: 5,
      widthM: null,
      thicknessM: null,
      diameterM: 0.08,
      outerDiameterM: null,
      wallThicknessM: null,
      quantity: 1,
    });
    assert.ok(Math.abs(r.totalWeightKg - 67.8584) < 0.01);
  });
});

const example = calculateMetalWeight({
  densityKgM3: WORKED_EXAMPLE.inputs.densityKgM3,
  shape: WORKED_EXAMPLE.inputs.shape,
  lengthM: WORKED_EXAMPLE.inputs.lengthM,
  widthM: WORKED_EXAMPLE.inputs.widthM,
  thicknessM: WORKED_EXAMPLE.inputs.thicknessM,
  diameterM: WORKED_EXAMPLE.inputs.diameterM,
  outerDiameterM: WORKED_EXAMPLE.inputs.outerDiameterM,
  wallThicknessM: WORKED_EXAMPLE.inputs.wallThicknessM,
  quantity: WORKED_EXAMPLE.inputs.quantity,
});
assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
assert.ok(Math.abs(example.volumePerPieceM3 - WORKED_EXAMPLE.outputs.volumePerPieceM3) < 1e-6);
assert.equal(example.quantity, WORKED_EXAMPLE.outputs.quantity);
assert.ok(Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('metal-weight/calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLumberWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('lumber-weight', () => {
  it('Alder red 448.5 kg/m³ · 2×0.2×0.05 m → 0.02 m³ · 8.97 kg', () => {
    const r = calculateLumberWeight({
      densityKgM3: 448.5,
      lengthM: 2,
      widthM: 0.2,
      thicknessM: 0.05,
      quantity: 1,
    });
    assert.equal(r.volumePerPieceM3, 0.02);
    assert.equal(r.totalWeightKg, 8.97);
  });

  it('scales with quantity', () => {
    const r = calculateLumberWeight({
      densityKgM3: 448.5,
      lengthM: 2,
      widthM: 0.2,
      thicknessM: 0.05,
      quantity: 5,
    });
    assert.equal(r.totalVolumeM3, 0.1);
    assert.equal(r.totalWeightKg, 44.85);
  });
});

{
  const example = calculateLumberWeight(WORKED_EXAMPLE.inputs);
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.equal(example.volumePerPieceM3, WORKED_EXAMPLE.outputs.volumePerPieceM3);
  assert.equal(example.weightPerPieceKg, WORKED_EXAMPLE.outputs.weightPerPieceKg);
  assert.equal(example.quantity, WORKED_EXAMPLE.outputs.quantity);
  assert.equal(example.totalVolumeM3, WORKED_EXAMPLE.outputs.totalVolumeM3);
  assert.equal(example.totalWeightKg, WORKED_EXAMPLE.outputs.totalWeightKg);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('lumber-weight calculation.test.ts: ok');

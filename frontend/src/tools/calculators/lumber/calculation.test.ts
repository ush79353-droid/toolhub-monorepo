import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLumber } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('lumber', () => {
  it('Omni FAQ: 10 × 2×0.3×0.05 m → 0.3 m³, 20 m length', () => {
    const r = calculateLumber({
      lengthM: 2,
      widthM: 0.3,
      thicknessM: 0.05,
      quantity: 10,
      pricePerPiece: null,
    });
    assert.equal(r.volumePerPieceM3, 0.03);
    assert.equal(r.totalVolumeM3, 0.3);
    assert.equal(r.totalLengthM, 20);
  });

  it('price per piece totals', () => {
    const r = calculateLumber({
      lengthM: 2,
      widthM: 0.3,
      thicknessM: 0.05,
      quantity: 10,
      pricePerPiece: 500,
    });
    assert.equal(r.totalCostPkr, 5000);
  });
});

{
  const example = calculateLumber(WORKED_EXAMPLE.inputs);
  assert.equal(example.volumePerPieceM3, WORKED_EXAMPLE.outputs.volumePerPieceM3);
  assert.equal(example.totalVolumeM3, WORKED_EXAMPLE.outputs.totalVolumeM3);
  assert.equal(example.totalLengthM, WORKED_EXAMPLE.outputs.totalLengthM);
  assert.equal(example.quantity, WORKED_EXAMPLE.outputs.quantity);
  assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('lumber calculation.test.ts: ok');

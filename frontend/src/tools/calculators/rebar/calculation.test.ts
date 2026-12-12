import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRebar } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rebar', () => {
  it('matches Omni example 6×4 m → 125.68 m and 21 pieces', () => {
    const r = calculateRebar({
      lengthM: 6,
      widthM: 4,
      spacingM: 0.4,
      edgeM: 0.08,
      pricePerMPkr: 2,
      stockLengthM: 6,
      priceEachPkr: null,
    });
    assert.equal(r.gridLengthM, 5.84);
    assert.equal(r.gridWidthM, 3.84);
    assert.equal(r.barsAlongLength, 16);
    assert.equal(r.barsAlongWidth, 11);
    assert.equal(r.totalLengthM, 125.68);
    assert.equal(r.pieces, 21);
    assert.equal(r.priceEachPkr, 12);
    assert.equal(r.totalCostPkr, 252);
  });

  it('rejects edge that collapses the grid', () => {
    assert.throws(() =>
      calculateRebar({
        lengthM: 1,
        widthM: 1,
        spacingM: 0.4,
        edgeM: 0.6,
        pricePerMPkr: 2,
        stockLengthM: 6,
        priceEachPkr: 12,
      }),
    );
  });
});

{
  const actual = calculateRebar({
    ...WORKED_EXAMPLE.inputs,
    priceEachPkr: WORKED_EXAMPLE.inputs.priceEachPkr,
  });
  assert.ok(Math.abs(actual.gridLengthM - WORKED_EXAMPLE.outputs.gridLengthM) < 1e-6);
  assert.ok(Math.abs(actual.gridWidthM - WORKED_EXAMPLE.outputs.gridWidthM) < 1e-6);
  assert.equal(actual.barsAlongLength, WORKED_EXAMPLE.outputs.barsAlongLength);
  assert.equal(actual.barsAlongWidth, WORKED_EXAMPLE.outputs.barsAlongWidth);
  assert.ok(Math.abs(actual.totalLengthM - WORKED_EXAMPLE.outputs.totalLengthM) < 1e-6);
  assert.equal(actual.pieces, WORKED_EXAMPLE.outputs.pieces);
  assert.equal(actual.priceEachPkr, WORKED_EXAMPLE.outputs.priceEachPkr);
  assert.equal(actual.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}

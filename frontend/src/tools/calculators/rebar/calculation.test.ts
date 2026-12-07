import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRebar } from './calculation';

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

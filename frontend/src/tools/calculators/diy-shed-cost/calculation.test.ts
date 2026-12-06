import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDiyShedCost } from './calculation';

describe('diy-shed-cost', () => {
  it('matches Omni slanted sample areas', () => {
    const r = calculateDiyShedCost({
      roofType: 'slanted',
      widthM: 1.5,
      lengthM: 2,
      wallHeightM: 2.4,
      roofRiseM: 0.6,
      overhangM: 0.4,
      priceFloor: 1000,
      priceWall: 500,
      priceRoof: 800,
    });
    assert.equal(r.floorAreaM2, 3);
    assert.equal(r.wallAreaM2, 17.7);
    assert.ok(Math.abs(r.rafterSpanM - 2.4772) < 1e-3);
    assert.ok(Math.abs(r.roofAreaM2 - 6.9358) < 1e-2);
    assert.equal(r.costFloor, 3000);
    assert.equal(r.costWall, 8850);
    assert.ok(r.totalCost !== null && r.totalCost > 3000 + 8850);
  });

  it('uses c=0 for flat roof wall gable term', () => {
    const r = calculateDiyShedCost({
      roofType: 'flat',
      widthM: 2,
      lengthM: 3,
      wallHeightM: 2,
      roofRiseM: 0,
      overhangM: 0.2,
      priceFloor: null,
      priceWall: null,
      priceRoof: null,
    });
    // Aw = 2(3+2)*2 + 0 = 20
    assert.equal(r.wallAreaM2, 20);
    assert.equal(r.floorAreaM2, 6);
  });
});

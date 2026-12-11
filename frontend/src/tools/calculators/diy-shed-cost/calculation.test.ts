import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDiyShedCost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateDiyShedCost({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(r.rafterSpanM - WORKED_EXAMPLE.outputs.rafterSpanM) < 1e-6);
    assert.equal(r.floorAreaM2, WORKED_EXAMPLE.outputs.floorAreaM2);
    assert.equal(r.wallAreaM2, WORKED_EXAMPLE.outputs.wallAreaM2);
    assert.ok(Math.abs(r.roofAreaM2 - WORKED_EXAMPLE.outputs.roofAreaM2) < 1e-6);
    assert.equal(r.costFloor, WORKED_EXAMPLE.outputs.costFloor);
    assert.equal(r.costWall, WORKED_EXAMPLE.outputs.costWall);
    assert.ok(
      r.costRoof != null &&
        Math.abs(r.costRoof - WORKED_EXAMPLE.outputs.costRoof) < 1e-6,
    );
    assert.ok(
      r.totalCost != null &&
        Math.abs(r.totalCost - WORKED_EXAMPLE.outputs.totalCost) < 1e-6,
    );
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

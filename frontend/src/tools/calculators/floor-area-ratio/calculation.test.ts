import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFloorAreaRatio } from './calculation';

describe('floor-area-ratio', () => {
  it('Omni example: 1400 built-up @ 60% → carpet 840; FAR ≈ 0.8035', () => {
    const r = calculateFloorAreaRatio({
      carpetArea: null,
      builtUpArea: 1400,
      carpetToBuiltUpRatio: 0.6,
      numberOfUnits: 100,
      commonArea: null,
      openSpaceArea: null,
      totalLandArea: 174240,
      indoorArea: null,
      wallsArea: null,
    });
    assert.equal(r.carpetArea, 840);
    assert.equal(r.totalBuiltUpArea, 140000);
    assert.equal(Math.round(r.floorAreaRatio! * 10000) / 10000, 0.8035);
  });

  it('super built-up and loading factor from common area', () => {
    const r = calculateFloorAreaRatio({
      carpetArea: 800,
      builtUpArea: 1000,
      carpetToBuiltUpRatio: null,
      numberOfUnits: 10,
      commonArea: 500,
      openSpaceArea: 2000,
      totalLandArea: 20000,
      indoorArea: null,
      wallsArea: null,
    });
    assert.equal(r.superBuiltUpArea, 1050);
    assert.equal(r.loadingFactor, 0.3125);
    assert.equal(r.openSpaceRatio, 0.1);
    assert.equal(r.floorAreaRatio, 0.5);
  });
});

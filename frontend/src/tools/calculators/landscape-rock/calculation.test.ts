import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLandscapeRock } from './calculation';

describe('landscape-rock', () => {
  it('4×5 m × 5 cm + 10% waste → 1.1 m³', () => {
    const r = calculateLandscapeRock({
      shape: 'rectangular',
      lengthM: 4,
      widthM: 5,
      diameterM: null,
      depthCm: 5,
      wastePercent: 10,
    });
    assert.equal(r.areaM2, 20);
    assert.equal(r.baseVolumeM3, 1);
    assert.equal(r.orderVolumeM3, 1.1);
  });

  it('circular diameter 4 m × 5 cm + 10% waste', () => {
    const r = calculateLandscapeRock({
      shape: 'circular',
      lengthM: null,
      widthM: null,
      diameterM: 4,
      depthCm: 5,
      wastePercent: 10,
    });
    assert.equal(Math.round(r.areaM2 * 1e4) / 1e4, 12.5664);
    assert.equal(Math.round(r.baseVolumeM3 * 1e4) / 1e4, 0.6283);
    assert.equal(Math.round(r.orderVolumeM3 * 1e4) / 1e4, 0.6912);
  });
});

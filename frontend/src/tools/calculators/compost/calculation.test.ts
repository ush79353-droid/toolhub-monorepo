import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { IN_TO_CM, calculateCompost } from './calculation';

describe('compost', () => {
  it('Omni garden heavy: 10×5 ft @ 2 in → ≈8.33 cu ft', () => {
    const lengthM = 10 * 0.3048;
    const widthM = 5 * 0.3048;
    const r = calculateCompost({
      lengthM,
      widthM,
      surfaceType: 'garden_high',
    });
    assert.ok(Math.abs(r.depthCm - 2 * IN_TO_CM) < 1e-9);
    // 50 ft² × 2/12 ft = 8.333… cu ft
    assert.ok(Math.abs(r.volumeCuFt - 50 * (2 / 12)) < 0.02);
  });

  it('custom depth + PKR cost', () => {
    const r = calculateCompost({
      lengthM: 2,
      widthM: 3,
      surfaceType: 'custom',
      depthCm: 5,
      pricePerM3: 1000,
    });
    assert.equal(r.areaM2, 6);
    assert.ok(Math.abs(r.volumeM3 - 0.3) < 1e-9);
    assert.equal(r.totalCostPkr, 300);
  });

  it('rejects non-positive dims', () => {
    assert.throws(() =>
      calculateCompost({
        lengthM: 0,
        widthM: 2,
        surfaceType: 'custom',
        depthCm: 5,
      }),
    );
  });
});

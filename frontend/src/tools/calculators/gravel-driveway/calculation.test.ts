import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGravelDriveway,
  DEFAULT_DENSITY_T_PER_M3,
} from './calculation';

describe('gravel driveway', () => {
  it('Omni FAQ 100×3×15 cm → 45 m³, 56.25 t, $900', () => {
    const r = calculateGravelDriveway({
      lengthM: 100,
      widthM: 3,
      depthCm: 15,
      pricePerM3: 20,
    });
    assert.equal(r.volumeM3, 45);
    assert.equal(r.densityTPerM3, DEFAULT_DENSITY_T_PER_M3);
    assert.equal(r.weightT, 56.25);
    assert.equal(r.totalCost, 900);
  });

  it('editable density', () => {
    const r = calculateGravelDriveway({
      lengthM: 10,
      widthM: 2,
      depthCm: 10,
      densityTPerM3: 1.5,
    });
    assert.equal(r.volumeM3, 2);
    assert.equal(r.weightT, 3);
    assert.equal(r.totalCost, null);
  });

  it('rejects non-positive dimensions', () => {
    assert.throws(() =>
      calculateGravelDriveway({ lengthM: 0, widthM: 3, depthCm: 15 }),
    );
  });
});

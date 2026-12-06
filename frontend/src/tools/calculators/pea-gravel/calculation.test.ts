import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePeaGravel } from './calculation';

describe('pea-gravel', () => {
  it('10×0.8 m × 7.5 cm → 0.6 m³ · 1072.8 kg', () => {
    const r = calculatePeaGravel({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.equal(r.volumeM3, 0.6);
    assert.equal(r.weightKg, 1072.8);
    assert.equal(r.weightT, 1.0728);
  });

  it('PKR/m3 cost', () => {
    const r = calculatePeaGravel({
      lengthM: 10,
      widthM: 0.8,
      depthCm: 7.5,
      pricePerTonne: null,
      pricePerM3: 5000,
    });
    assert.equal(r.totalCostPkr, 3000);
    assert.equal(r.costBasis, 'm3');
  });
});

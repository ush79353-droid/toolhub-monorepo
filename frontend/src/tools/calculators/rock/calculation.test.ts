import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRock } from './calculation';

describe('rock', () => {
  it('rectangular gravel fill without waste', () => {
    const r = calculateRock({
      lengthM: 4,
      widthM: 2,
      depthCm: 10,
      wastePct: 0,
      pricePerTonne: null,
    });
    // V = 8 × 0.1 = 0.8 m³; mass = 0.8 × 1800 = 1440 kg
    assert.equal(r.volumeM3, 0.8);
    assert.equal(r.weightKg, 1440);
    assert.equal(r.finalWeightKg, 1440);
  });

  it('applies 10% waste to final weight', () => {
    const r = calculateRock({
      lengthM: 4,
      widthM: 2,
      depthCm: 10,
      wastePct: 10,
      pricePerTonne: 1000,
    });
    assert.equal(r.finalWeightKg, 1584);
    assert.equal(r.finalWeightT, 1.584);
    assert.equal(r.totalCostPkr, 1584);
  });
});

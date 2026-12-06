import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLimestone } from './calculation';

describe('limestone', () => {
  it('Omni sample: 10×3 m × 10 cm, 10% waste, 2410 → 3.3 m³, 7953 kg', () => {
    const r = calculateLimestone({
      densityKgM3: 2410,
      lengthM: 10,
      widthM: 3,
      depthCm: 10,
      wastePercent: 10,
      pricePerTonne: null,
      pricePerM3: null,
    });
    assert.equal(r.baseVolumeM3, 3);
    assert.equal(r.volumeNeededM3, 3.3);
    assert.equal(r.weightKg, 7953);
    assert.equal(r.weightT, 7.953);
  });

  it('prompt default 5% waste and PKR/t cost', () => {
    const r = calculateLimestone({
      densityKgM3: 2410,
      lengthM: 10,
      widthM: 3,
      depthCm: 10,
      wastePercent: 5,
      pricePerTonne: 10000,
      pricePerM3: null,
    });
    assert.equal(r.volumeNeededM3, 3.15);
    assert.equal(r.weightKg, 7591.5);
    assert.equal(r.totalCostPkr, 75915);
    assert.equal(r.costBasis, 'tonne');
  });
});

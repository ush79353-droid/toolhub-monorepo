import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePlateWeight } from './calculation';

describe('plate-weight', () => {
  it('Omni lead sample 0.8×2.4 m × 5 mm → 108.864 kg', () => {
    const r = calculatePlateWeight({
      densityKgM3: 11340,
      shape: 'rectangular',
      lengthCm: 80,
      widthCm: 240,
      diameterCm: null,
      thicknessCm: 0.5,
      quantity: 1,
    });
    assert.equal(r.volumeCm3, 9600);
    assert.equal(r.weightPerPlateKg, 108.864);
  });

  it('silver 50×30×0.5 cm → 7.875 kg', () => {
    const r = calculatePlateWeight({
      densityKgM3: 10500,
      shape: 'rectangular',
      lengthCm: 50,
      widthCm: 30,
      diameterCm: null,
      thicknessCm: 0.5,
      quantity: 1,
    });
    assert.equal(r.volumeCm3, 750);
    assert.equal(r.totalWeightKg, 7.875);
  });
});

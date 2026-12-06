import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGlassWeight } from './calculation';

describe('glass-weight', () => {
  it('annealed 40×40×12 mm ×1 → 4.8 kg', () => {
    const r = calculateGlassWeight({
      densityGPerCm3: 2.5,
      shape: 'rectangular',
      heightCm: 40,
      widthCm: 40,
      diameterCm: null,
      thicknessMm: 12,
      quantity: 1,
    });
    assert.equal(r.volumeCm3, 1920);
    assert.equal(r.totalWeightKg, 4.8);
  });

  it('Omni window glass aquarium: 40×40×12 mm ×5 → 24.096 kg', () => {
    const r = calculateGlassWeight({
      densityGPerCm3: 2.51,
      shape: 'rectangular',
      heightCm: 40,
      widthCm: 40,
      diameterCm: null,
      thicknessMm: 12,
      quantity: 5,
    });
    assert.equal(r.weightPerPieceKg, 4.8192);
    assert.equal(r.totalWeightKg, 24.096);
  });
});

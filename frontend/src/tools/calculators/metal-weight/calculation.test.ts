import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMetalWeight } from './calculation';

describe('metal-weight', () => {
  it('steel plate 1×0.5×0.01 m → 39.3 kg', () => {
    const r = calculateMetalWeight({
      densityKgM3: 7860,
      shape: 'rectangular',
      lengthM: 1,
      widthM: 0.5,
      thicknessM: 0.01,
      diameterM: null,
      outerDiameterM: null,
      wallThicknessM: null,
      quantity: 1,
    });
    assert.equal(r.volumePerPieceM3, 0.005);
    assert.equal(r.totalWeightKg, 39.3);
  });

  it('aluminum wire radius 0.04 m length 5 m ≈ 67.86 kg (π exact)', () => {
    const r = calculateMetalWeight({
      densityKgM3: 2700,
      shape: 'wire',
      lengthM: 5,
      widthM: null,
      thicknessM: null,
      diameterM: 0.08,
      outerDiameterM: null,
      wallThicknessM: null,
      quantity: 1,
    });
    assert.ok(Math.abs(r.totalWeightKg - 67.8584) < 0.01);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSteelWeight } from './calculation';

describe('steel-weight', () => {
  it('Omni FAQ: 12 mm × 12 m at 7850 → ~10.654 kg', () => {
    const r = calculateSteelWeight({
      steelType: 'c1020',
      shape: 'roundBar',
      diameterMm: 12,
      lengthMm: 12000,
      quantity: 1,
    });
    assert.ok(Math.abs(r.totalWeightKg - 10.654) < 0.01);
  });

  it('Omni square bars: 17 mm × 1.2 m × 20 cold-drawn → ~54.31 kg', () => {
    const r = calculateSteelWeight({
      steelType: 'coldDrawn',
      shape: 'squareBar',
      sideMm: 17,
      lengthMm: 1200,
      quantity: 20,
    });
    assert.ok(Math.abs(r.weightPerPieceKg - 2.7154) < 0.01);
    assert.ok(Math.abs(r.totalWeightKg - 54.308) < 0.05);
  });
});

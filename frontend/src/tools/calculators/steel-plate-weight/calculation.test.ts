import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSteelPlateWeight } from './calculation';

describe('steel-plate-weight', () => {
  it('Omni FAQ: five 20 cm mild squares × 1 cm → 15.74 kg', () => {
    const r = calculateSteelPlateWeight({
      steelType: 'mild',
      shape: 'square',
      sideCm: 20,
      thicknessCm: 1,
      quantity: 5,
    });
    assert.ok(Math.abs(r.volumeM3 - 0.0004) < 1e-9);
    assert.ok(Math.abs(r.weightPerPieceKg - 3.148) < 1e-3);
    assert.ok(Math.abs(r.totalWeightKg - 15.74) < 1e-2);
  });

  it('carbon steel rectangle 200×100×0.5 cm × 1 → 78.4 kg', () => {
    const r = calculateSteelPlateWeight({
      steelType: 'carbon',
      shape: 'rectangle',
      lengthCm: 200,
      widthCm: 100,
      thicknessCm: 0.5,
      quantity: 1,
    });
    // 2 m × 1 m × 0.005 m × 7840 = 78.4
    assert.ok(Math.abs(r.totalWeightKg - 78.4) < 1e-3);
  });
});

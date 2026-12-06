import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSiding } from './calculation';
import { validateSidingInput } from './validation';
import { createDefaultInput } from './types';

describe('siding', () => {
  it('computes wall net area with default door size and 5% waste', () => {
    // 10×3 wall = 30; one 2.0×0.9 door = 1.8; net=28.2; *1.05=29.61
    const r = calculateSiding({
      surface: 'wall',
      heightM: 3,
      widthM: 10,
      doorCount: 1,
      doorHeightM: 2,
      doorWidthM: 0.9,
      windowCount: 0,
      windowHeightM: 1.2,
      windowWidthM: 0.9,
      wastePercent: 5,
      unitPricePerM2: 100,
    });
    assert.equal(r.netAreaM2, 28.2);
    assert.equal(r.sidingNeededM2, 29.61);
    assert.equal(r.totalPrice, 2961);
  });

  it('uses half area for gable and rejects blank wall', () => {
    const g = calculateSiding({
      surface: 'gable',
      heightM: 4,
      widthM: 10,
      doorCount: 0,
      doorHeightM: 2,
      doorWidthM: 0.9,
      windowCount: 0,
      windowHeightM: 1.2,
      windowWidthM: 0.9,
      wastePercent: 0,
      unitPricePerM2: null,
    });
    assert.equal(g.grossAreaM2, 20);
    assert.equal(g.sidingNeededM2, 20);
    assert.equal(validateSidingInput(createDefaultInput()).isValid, false);
  });
});

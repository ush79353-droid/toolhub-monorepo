import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePaint } from './calculation';

describe('Paint calculator', () => {
  it('defaults openings: 4×3×2.5 room', () => {
    const r = calculatePaint({
      lengthM: 4,
      widthM: 3,
      ceilingHeightM: 2.5,
      doorHeightCm: 200,
      doorWidthCm: 90,
      doorCount: 1,
      windowHeightCm: 90,
      windowWidthCm: 60,
      windowCount: 1,
      coats: 1,
      efficiencyM2PerL: 16,
      pricePerL: 1000,
    });
    // walls 2*(4+3)*2.5 = 35; doors 1.8; windows 0.54 → 32.66 m²; /16 = 2.04125 L
    assert.equal(r.wallAreaM2, 35);
    assert.equal(r.doorAreaM2, 1.8);
    assert.equal(r.windowAreaM2, 0.54);
    assert.equal(r.paintAreaM2, 32.66);
    assert.equal(r.paintLiters, 2.0413);
    assert.equal(r.totalCost, 2041.25);
  });
});

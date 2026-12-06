import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFlooring } from './calculation';

describe('flooring', () => {
  it('5×4 m with 5% waste → 21 m² material', () => {
    const r = calculateFlooring({
      lengthM: 5,
      widthM: 4,
      wastePercent: 5,
      pricePerM2: 1000,
    });
    assert.equal(r.roomAreaM2, 20);
    assert.equal(r.materialAreaM2, 21);
    assert.equal(r.totalCostPkr, 21000);
  });

  it('Omni dining-room ft sample scaled: 16×13 +5% ×2.59', () => {
    const r = calculateFlooring({
      lengthM: 16,
      widthM: 13,
      wastePercent: 5,
      pricePerM2: 2.59,
    });
    assert.equal(r.roomAreaM2, 208);
    assert.equal(r.materialAreaM2, 218.4);
    assert.equal(r.totalCostPkr, 565.66);
  });
});

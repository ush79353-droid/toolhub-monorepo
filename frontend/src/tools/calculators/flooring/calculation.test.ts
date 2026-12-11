import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFlooring } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const worked = calculateFlooring({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.roomAreaM2, WORKED_EXAMPLE.outputs.roomAreaM2);
  assert.equal(worked.materialAreaM2, WORKED_EXAMPLE.outputs.materialAreaM2);
  assert.equal(worked.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}

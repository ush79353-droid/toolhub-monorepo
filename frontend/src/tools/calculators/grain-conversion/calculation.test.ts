import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGrainConversion } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('grain-conversion', () => {
  it('1 t Corn Ear (husked) → bushels', () => {
    // 1000 / 31.8 ≈ 31.4465
    const r = calculateGrainConversion({
      commodityId: 'HLuioBrpXSL3iTZADp3tl',
      amount: 1,
      amountUnit: 't',
    });
    assert.equal(r.primary.kgPerBu, 31.8);
    assert.equal(r.primary.bushels, 31.4465);
  });

  it('price total = bushels × price/bu', () => {
    const r = calculateGrainConversion({
      commodityId: '8aAxBMDxIaop1eDINyGtI',
      amount: 27.2,
      amountUnit: 'kg',
      pricePerBushel: 5,
    });
    assert.equal(r.primary.bushels, 1);
    assert.equal(r.primary.priceTotal, 5);
  });
});

{
  const example = calculateGrainConversion({
    commodityId: WORKED_EXAMPLE.inputs.commodityId,
    amount: WORKED_EXAMPLE.inputs.amount,
    amountUnit: WORKED_EXAMPLE.inputs.amountUnit,
  });
  assert.equal(example.primary.kgPerBu, WORKED_EXAMPLE.outputs.kgPerBu);
  assert.equal(example.primary.amountKg, WORKED_EXAMPLE.outputs.amountKg);
  assert.ok(
    Math.abs(example.primary.bushels - WORKED_EXAMPLE.outputs.bushels) < 1e-6,
  );
}

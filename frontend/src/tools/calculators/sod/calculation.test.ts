import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSod } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sod', () => {
  it('10×5 m, 10% waste, 2×0.5 m rolls, PKR 500/m²', () => {
    const r = calculateSod({
      lengthM: '10',
      widthM: '5',
      wastePercent: '10',
      rollLengthM: '2',
      rollWidthM: '0.5',
      pricePerM2Pkr: '500',
    });
    assert.equal(r.fieldAreaM2, 50);
    assert.equal(r.areaWithWasteM2, 55);
    assert.equal(r.rollAreaM2, 1);
    assert.equal(r.rollsNeeded, 55);
    assert.equal(r.totalCostPkr, 27500);
  });
});

{
  const r = calculateSod({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.fieldAreaM2, WORKED_EXAMPLE.outputs.fieldAreaM2);
  assert.equal(r.areaWithWasteM2, WORKED_EXAMPLE.outputs.areaWithWasteM2);
  assert.equal(r.rollAreaM2, WORKED_EXAMPLE.outputs.rollAreaM2);
  assert.equal(r.rollsNeeded, WORKED_EXAMPLE.outputs.rollsNeeded);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}

console.log('sod calculation.test.ts: ok');

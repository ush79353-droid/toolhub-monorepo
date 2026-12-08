import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSod } from './calculation';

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

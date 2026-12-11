import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePaver,
  paversPerSquareMeterFromMm,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Paver calculator', () => {
  it('100×200 mm → 50 /m²', () => {
    assert.ok(Math.abs(paversPerSquareMeterFromMm(100, 200) - 50) < 1e-9);
  });

  it('ceil count for 10 m² @ 50/m²', () => {
    const r = calculatePaver({
      widthM: 2,
      lengthM: 5,
      count: 1,
      paversPerM2: 50,
      pricePerPaver: 10,
      installPricePerM2: 100,
    });
    assert.equal(r.projectAreaM2, 10);
    assert.equal(r.paverCount, 500);
    assert.equal(r.materialCost, 5000);
    assert.equal(r.installCost, 1000);
    assert.equal(r.totalCost, 6000);
  });
});

const example = calculatePaver({ ...WORKED_EXAMPLE.inputs });
assert.equal(example.projectAreaM2, WORKED_EXAMPLE.outputs.projectAreaM2);
assert.equal(example.paversPerM2, WORKED_EXAMPLE.outputs.paversPerM2);
assert.equal(example.paverCount, WORKED_EXAMPLE.outputs.paverCount);
assert.equal(example.materialCost, WORKED_EXAMPLE.outputs.materialCost);
assert.equal(example.installCost, WORKED_EXAMPLE.outputs.installCost);
assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);

console.log('paver/calculation.test.ts: ok');

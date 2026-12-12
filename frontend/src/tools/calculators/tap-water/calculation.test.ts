import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTapWater } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTapWater', () => {
  it('2 L/day, 1 person, 50 PKR/m³, 500 mL @ 40 PKR', () => {
    const r = calculateTapWater({
      waterLitersPerDay: 2,
      peopleInHousehold: 1,
      tapCostPkrPerM3: 50,
      bottleCapacityMl: 500,
      bottleCostPkr: 40,
    });
    // daily tap = 50/1000*2 = 0.1; annual = 0.1*365.25
    assert.equal(r.tapCostPerYearPkr, Math.round(0.1 * 365.25 * 100) / 100);
    // daily bottle = (2/500*1000)*40 = 160; annual = 160*365.25
    assert.equal(r.bottledCostPerYearPkr, Math.round(160 * 365.25 * 100) / 100);
    assert.equal(r.savings5y, Math.round((160 - 0.1) * 365.25 * 5 * 100) / 100);
    assert.ok(r.bottledMoreExpensivePct != null && r.bottledMoreExpensivePct > 1000);
  });
});

const example = calculateTapWater(WORKED_EXAMPLE.inputs);
assert.equal(example.tapCostPerYearPkr, WORKED_EXAMPLE.outputs.tapCostPerYearPkr);
assert.equal(example.bottledCostPerYearPkr, WORKED_EXAMPLE.outputs.bottledCostPerYearPkr);
assert.equal(
  example.bottledMoreExpensivePct,
  WORKED_EXAMPLE.outputs.bottledMoreExpensivePct,
);
assert.equal(example.savings5y, WORKED_EXAMPLE.outputs.savings5y);

import assert from 'node:assert/strict';
import { calculateBondCurrentYield } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateBondCurrentYield(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.equal(result.annualCoupon, WORKED_EXAMPLE.outputs.annualCoupon);
assert.equal(result.couponPerPeriod, WORKED_EXAMPLE.outputs.couponPerPeriod);
assert.ok(
  Math.abs(
    result.currentYieldPercent - WORKED_EXAMPLE.outputs.currentYieldPercent
  ) < 1e-6
);

console.log('bond-current-yield/calculation.test.ts: ok');

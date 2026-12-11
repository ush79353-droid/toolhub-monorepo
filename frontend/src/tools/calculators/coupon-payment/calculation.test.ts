import assert from 'node:assert/strict';
import { calculateCouponPayment } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateCouponPayment(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.equal(result.annualCoupon, WORKED_EXAMPLE.outputs.annualCoupon);
assert.equal(result.couponPayment, WORKED_EXAMPLE.outputs.couponPayment);
assert.ok(
  Math.abs(
    (result.currentYieldPercent ?? NaN) -
      WORKED_EXAMPLE.outputs.currentYieldPercent
  ) < 1e-6
);

console.log('coupon-payment calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { calculateGeorgiaOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateGeorgiaOvertime(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.equal(result.hourlyOvertimeRate, WORKED_EXAMPLE.outputs.hourlyOvertimeRate);
assert.ok(
  Math.abs(result.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay) < 1e-6
);
assert.equal(result.monthlyOvertimePay, WORKED_EXAMPLE.outputs.monthlyOvertimePay);
assert.ok(
  Math.abs(result.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay) < 1e-6
);

console.log('georgia-overtime calculation.test.ts: ok');

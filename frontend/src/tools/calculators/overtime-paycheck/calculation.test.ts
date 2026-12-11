import assert from 'node:assert/strict';
import { calculateOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateOvertime(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.hourlyOvertimeRate, WORKED_EXAMPLE.outputs.hourlyOvertimeRate);
assert.ok(
  Math.abs(example.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay) < 1e-6,
);
assert.equal(example.monthlyOvertimePay, WORKED_EXAMPLE.outputs.monthlyOvertimePay);
assert.ok(
  Math.abs(example.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay) < 1e-6,
);

console.log('overtime-paycheck/calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { calculateSalaryWithOvertime } from './calculation.ts';
import { WORKED_EXAMPLE } from './worked-example.ts';

const r = calculateSalaryWithOvertime(WORKED_EXAMPLE.inputs);
assert.ok(r);
assert.equal(r.hourlyOvertimeRate, WORKED_EXAMPLE.outputs.hourlyOvertimeRate);
assert.ok(
  Math.abs(r.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay) < 1e-6
);
assert.equal(r.monthlyOvertimePay, WORKED_EXAMPLE.outputs.monthlyOvertimePay);
assert.ok(
  Math.abs(r.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay) < 1e-6
);

console.log('salary-with-overtime calculation.test.ts: ok');

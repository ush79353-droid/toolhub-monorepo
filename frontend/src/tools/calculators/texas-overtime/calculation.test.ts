import assert from 'node:assert/strict';
import { calculateTexasOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const basic = calculateTexasOvertime({
  hourlyRegularRate: 20,
  weeklyRegularHours: 40,
  overtimeMultiplier: 1.5,
  monthlyOvertimeHours: 10,
});
assert.ok(basic);
assert.equal(basic.hourlyOvertimeRate, 30);
assert.equal(basic.monthlyOvertimePay, 300);

assert.equal(
  calculateTexasOvertime({
    hourlyRegularRate: -1,
    weeklyRegularHours: 40,
    overtimeMultiplier: 1.5,
    monthlyOvertimeHours: 10,
  }),
  null,
);

{
  const example = calculateTexasOvertime(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.hourlyOvertimeRate, WORKED_EXAMPLE.outputs.hourlyOvertimeRate);
  assert.ok(
    Math.abs(example.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay) < 1e-6,
  );
  assert.equal(example.monthlyOvertimePay, WORKED_EXAMPLE.outputs.monthlyOvertimePay);
  assert.ok(
    Math.abs(example.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay) < 1e-6,
  );
}

console.log('texas-overtime/calculation.test.ts: ok');

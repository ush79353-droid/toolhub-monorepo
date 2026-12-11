import assert from 'node:assert/strict';

import { calculateCaliforniaOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const we = WORKED_EXAMPLE;
  const actual = calculateCaliforniaOvertime(we.inputs);
  assert.ok(actual);
  assert.equal(actual.hourlyRate, we.outputs.hourlyRate);
  assert.equal(actual.weeklyHours, we.outputs.weeklyHours);
  assert.ok(Math.abs(actual.monthlyRegularPay - we.outputs.monthlyRegularPay) < 1e-6);
  assert.ok(Math.abs(actual.overtimeHourlyRate - we.outputs.overtimeHourlyRate) < 1e-6);
  assert.ok(
    Math.abs(actual.overtimeHoursPerMonth - we.outputs.overtimeHoursPerMonth) < 1e-6
  );
  assert.ok(Math.abs(actual.monthlyOvertimePay - we.outputs.monthlyOvertimePay) < 1e-6);
  assert.ok(Math.abs(actual.monthlyTotalPay - we.outputs.monthlyTotalPay) < 1e-6);
}

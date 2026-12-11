import assert from 'node:assert/strict';
import { calculateFloridaOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const worked = calculateFloridaOvertime({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.equal(worked.hourlyOvertimeRate, WORKED_EXAMPLE.outputs.hourlyOvertimeRate);
  assert.ok(
    Math.abs(worked.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay) < 1e-6,
  );
  assert.equal(worked.monthlyOvertimePay, WORKED_EXAMPLE.outputs.monthlyOvertimePay);
  assert.ok(
    Math.abs(worked.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay) < 1e-6,
  );
}

console.log('florida-overtime calculation.test.ts: ok');

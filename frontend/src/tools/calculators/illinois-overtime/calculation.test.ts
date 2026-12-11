/**
 * Run: npx tsx src/tools/calculators/illinois-overtime/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateIllinoisOvertime } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateIllinoisOvertime(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(
    example.hourlyOvertimeRate,
    WORKED_EXAMPLE.outputs.hourlyOvertimeRate,
  );
  assert.ok(
    Math.abs(
      example.monthlyRegularPay - WORKED_EXAMPLE.outputs.monthlyRegularPay,
    ) < 1e-6,
  );
  assert.equal(
    example.monthlyOvertimePay,
    WORKED_EXAMPLE.outputs.monthlyOvertimePay,
  );
  assert.ok(
    Math.abs(
      example.monthlyTotalPay - WORKED_EXAMPLE.outputs.monthlyTotalPay,
    ) < 1e-6,
  );
}

console.log('illinois-overtime calculation.test.ts: ok');

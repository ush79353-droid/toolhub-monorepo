import assert from 'node:assert/strict';
import {
  calculateMaintenanceFluids,
  fourTwoOneHourlyMl,
  hollidaySegarDailyMl,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(hollidaySegarDailyMl(20), 1500);
assert.equal(fourTwoOneHourlyMl(20), 60);
assert.ok(Math.abs(1500 / 24 - 62.5) < 1e-9);

{
  const r = calculateMaintenanceFluids(20);
  assert.equal(r.dailyMl, 1500);
  assert.equal(r.hourly421Ml, 60);
  assert.equal(r.bolus20MlPerKg, 400);
}

assert.equal(hollidaySegarDailyMl(10), 1000);
assert.equal(hollidaySegarDailyMl(25), 1600);
assert.equal(fourTwoOneHourlyMl(25), 65);

{
  const example = calculateMaintenanceFluids(WORKED_EXAMPLE.inputs.weightKg);
  assert.equal(example.dailyMl, WORKED_EXAMPLE.outputs.dailyMl);
  assert.equal(example.hourly421Ml, WORKED_EXAMPLE.outputs.hourly421Ml);
  assert.equal(
    example.dailyDividedBy24,
    WORKED_EXAMPLE.outputs.dailyDividedBy24,
  );
  assert.equal(example.bolus20MlPerKg, WORKED_EXAMPLE.outputs.bolus20MlPerKg);
}

console.log('maintenance-fluids calculation.test.ts: ok');

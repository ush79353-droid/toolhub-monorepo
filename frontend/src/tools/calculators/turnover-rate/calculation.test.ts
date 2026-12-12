import assert from 'node:assert/strict';
import { averageFromStartEnd, calculateTurnoverRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const avg = averageFromStartEnd(
    WORKED_EXAMPLE.inputs.employeesAtStart,
    WORKED_EXAMPLE.inputs.employeesAtEnd,
  );
  assert.equal(avg, WORKED_EXAMPLE.outputs.averageEmployees);
  const worked = calculateTurnoverRate(avg!, WORKED_EXAMPLE.inputs.employeesWhoLeft);
  assert.ok(worked);
  assert.equal(worked!.averageEmployees, WORKED_EXAMPLE.outputs.averageEmployees);
  assert.ok(
    Math.abs(worked!.turnoverRatePercent - WORKED_EXAMPLE.outputs.turnoverRatePercent) < 1e-6,
  );
  assert.equal(worked!.formattedRate, WORKED_EXAMPLE.outputs.formattedRate);
  assert.equal(worked!.formattedAverage, WORKED_EXAMPLE.outputs.formattedAverage);
}

console.log('turnover-rate calculation.test.ts: ok');
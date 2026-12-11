import assert from 'node:assert/strict';
import { calculateBurnRate, formatResultSummary } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(formatResultSummary('Burn Rate Calculator', createDefaultInput(), null, '/tools/burn-rate'), '');

{
  const input = createDefaultInput();
  input.initialBalance = 100_000;
  input.finalBalance = 60_000;
  input.duration = 4;
  input.durationUnit = 'months';
  const result = calculateBurnRate(input);
  assert.ok(result);
  assert.equal(result.burnRateMonthly, 10_000);
  assert.equal(result.cashRunwayMonths, 6);
  assert.equal(result.cashRunwayDisplay, '6');
}

{
  const input = createDefaultInput();
  input.initialBalance = 50_000;
  input.finalBalance = 50_000;
  input.duration = 3;
  const result = calculateBurnRate(input);
  assert.ok(result);
  assert.equal(result.burnRateMonthly, 0);
  assert.equal(result.cashRunwayDisplay, 'N/A');
}

{
  const result = calculateBurnRate({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.equal(result.burnRateMonthly, WORKED_EXAMPLE.outputs.burnRateMonthly);
  assert.equal(result.cashRunwayMonths, WORKED_EXAMPLE.outputs.cashRunwayMonths);
  assert.equal(result.burnRateDisplay, WORKED_EXAMPLE.outputs.burnRateDisplay);
  assert.equal(result.cashRunwayDisplay, WORKED_EXAMPLE.outputs.cashRunwayDisplay);
  assert.equal(result.durationMonths, WORKED_EXAMPLE.outputs.durationMonths);
}

console.log('burn-rate calculation.test.ts: ok');

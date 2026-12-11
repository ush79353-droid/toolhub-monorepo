import assert from 'node:assert/strict';
import { calculateBondYield } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateBondYield(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.ok(
  Math.abs(
    result.bondYieldPercent - WORKED_EXAMPLE.outputs.bondYieldPercent
  ) < 1e-6
);
assert.equal(result.periodsPerYear, WORKED_EXAMPLE.outputs.periodsPerYear);
assert.equal(result.totalPeriods, WORKED_EXAMPLE.outputs.totalPeriods);

console.log('bond-yield/calculation.test.ts: ok');

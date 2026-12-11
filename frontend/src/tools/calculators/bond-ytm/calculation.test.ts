import assert from 'node:assert/strict';
import { calculateBondYtm } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateBondYtm(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.ok(
  Math.abs(result.ytmPercent - WORKED_EXAMPLE.outputs.ytmPercent) < 1e-6
);
assert.equal(result.periodsPerYear, WORKED_EXAMPLE.outputs.periodsPerYear);
assert.equal(result.totalPeriods, WORKED_EXAMPLE.outputs.totalPeriods);

console.log('bond-ytm/calculation.test.ts: ok');

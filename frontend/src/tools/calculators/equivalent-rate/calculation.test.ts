import assert from 'node:assert/strict';
import { calculateEquivalentRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateEquivalentRate(WORKED_EXAMPLE.inputs);
assert.ok(result);
assert.ok(Math.abs(result.equivalentRatePercent - WORKED_EXAMPLE.outputs.equivalentRatePercent) < 1e-6);
assert.ok(Math.abs(result.aerPercent - WORKED_EXAMPLE.outputs.aerPercent) < 1e-6);
assert.equal(result.formattedEquivalentRate, WORKED_EXAMPLE.outputs.formattedEquivalentRate);
assert.equal(result.formattedAer, WORKED_EXAMPLE.outputs.formattedAer);

console.log('equivalent-rate calculation.test.ts: ok');

/**
 * Runnable self-check for Future Value Calculator.
 * Run: npx tsx src/tools/calculators/future-value/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateFutureValue } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateFutureValue({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.ok(Math.abs(example.futureValue - WORKED_EXAMPLE.outputs.futureValue) < 1e-6);
assert.ok(Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(example.netContributions, WORKED_EXAMPLE.outputs.netContributions);
assert.equal(example.formattedFutureValue, WORKED_EXAMPLE.outputs.formattedFutureValue);
assert.equal(example.formattedTotalInterest, WORKED_EXAMPLE.outputs.formattedTotalInterest);

console.log('future-value/calculation.test.ts: ok');

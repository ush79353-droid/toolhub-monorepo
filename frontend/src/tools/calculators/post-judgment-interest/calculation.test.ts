import assert from 'node:assert/strict';
import { calculatePostJudgmentInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculatePostJudgmentInterest({
  judgmentAmount: WORKED_EXAMPLE.inputs.judgmentAmount,
  interestRatePercent: WORKED_EXAMPLE.inputs.interestRatePercent,
  elapsedDays: WORKED_EXAMPLE.inputs.elapsedDays,
});
assert.ok(example != null);
assert.ok(
  Math.abs(example - WORKED_EXAMPLE.outputs.accumulatedInterest) < 1e-6
);

console.log('post-judgment-interest/calculation.test.ts: ok');

import assert from 'node:assert/strict';
import {
  calculateTimesInterestEarned,
  formatTieRatio,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateTimesInterestEarned({ ebit: 50_000, totalInterest: 10_000 }), 5);
assert.equal(calculateTimesInterestEarned({ ebit: 10_000, totalInterest: 0 }), null);
assert.equal(calculateTimesInterestEarned({ ebit: Number.NaN, totalInterest: 1 }), null);

{
  const ratio = calculateTimesInterestEarned({ ...WORKED_EXAMPLE.inputs });
  assert.ok(ratio != null);
  assert.equal(ratio, WORKED_EXAMPLE.outputs.ratio);
  assert.equal(formatTieRatio(ratio!), WORKED_EXAMPLE.outputs.display);
}

console.log('times-interest-earned calculation.test.ts: ok');

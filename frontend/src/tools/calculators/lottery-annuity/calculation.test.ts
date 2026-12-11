import assert from 'node:assert/strict';
import { firstLotteryPayout } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = firstLotteryPayout(WORKED_EXAMPLE.inputs);
  assert.ok(example != null);
  assert.ok(
    Math.abs(example! - WORKED_EXAMPLE.outputs.firstPayout) < 1e-6,
  );
}

console.log('lottery-annuity calculation.test.ts: ok');

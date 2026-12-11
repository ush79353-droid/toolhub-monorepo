import assert from 'node:assert/strict';
import {
  calculateInterestPerDay,
  formatDailyRatePercent,
  formatInterestMoney,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateInterestPerDay(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.interestPerDay - WORKED_EXAMPLE.outputs.interestPerDay) < 1e-6,
);
assert.ok(
  Math.abs(
    example.interestRatePerDayPercent -
      WORKED_EXAMPLE.outputs.interestRatePerDayPercent,
  ) < 1e-6,
);
assert.equal(
  formatInterestMoney(example.interestPerDay, 'USD'),
  WORKED_EXAMPLE.outputs.formattedInterestPerDay,
);
assert.equal(
  formatDailyRatePercent(example.interestRatePerDayPercent),
  WORKED_EXAMPLE.outputs.formattedDailyRatePercent,
);

console.log('interest-per-day/calculation.test.ts: ok');

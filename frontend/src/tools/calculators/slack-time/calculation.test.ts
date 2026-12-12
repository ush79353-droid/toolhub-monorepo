/**
 * Self-check for slack time.
 * Run: npx tsx --test src/tools/calculators/slack-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calendarDayDiff,
  computeDateSlack,
  computeDurationSlack,
  formatSlackValue,
  isValidIsoDate,
  signedWorkingDayDiff,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateSlackTime, validateSlackTimeInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  computeDateSlack({
    earliestStart: '2027-03-01',
    latestStart: '2027-03-14',
    calendarMode: 'calendar',
  }).slackDays,
  13
);

assert.equal(
  computeDateSlack({
    earliestStart: '2027-04-10',
    latestStart: '2027-04-10',
    calendarMode: 'calendar',
  }).slackDays,
  0
);

assert.equal(
  computeDateSlack({
    earliestStart: '2027-05-20',
    latestStart: '2027-05-15',
    calendarMode: 'calendar',
  }).slackDays,
  -5
);

assert.equal(
  computeDateSlack({
    earliestStart: '2027-01-28',
    latestStart: '2027-02-05',
    calendarMode: 'calendar',
  }).slackDays,
  8
);

assert.equal(
  computeDateSlack({
    earliestStart: '2028-02-27',
    latestStart: '2028-03-02',
    calendarMode: 'calendar',
  }).slackDays,
  4
);

assert.equal(
  computeDateSlack({
    earliestStart: '2027-12-28',
    latestStart: '2028-01-05',
    calendarMode: 'calendar',
  }).slackDays,
  8
);

assert.equal(
  computeDurationSlack({ earliest: 6, latest: 18, unit: 'hours' }).slackValue,
  12
);

assert.equal(isValidIsoDate('2027-02-30'), false);
assert.equal(isValidIsoDate('2027-03-01'), true);

// DST-safe UTC calendar span (US spring forward 2027-03-14)
assert.equal(calendarDayDiff('2027-03-13', '2027-03-15'), 2);

// Weekend exclusion: Fri 2027-03-05 → Mon 2027-03-08 = 1 working day (Mon)
assert.equal(
  signedWorkingDayDiff('2027-03-05', '2027-03-08', []),
  1
);

// Holiday exclusion: skip Mon 2027-03-08 as holiday → Fri→Tue = 1 working day (Tue)
assert.equal(
  signedWorkingDayDiff('2027-03-05', '2027-03-09', ['2027-03-08']),
  1
);

// Negative working-day difference
assert.equal(
  signedWorkingDayDiff('2027-03-08', '2027-03-05', []),
  -1
);

{
  const input = {
    ...createEmptyInput(),
    earliestStartDate: 'not-a-date',
    latestStartDate: '2027-03-14',
  };
  assert.equal(validateSlackTimeInputs(input).ok, false);
}

{
  const { result } = evaluateSlackTime({
    ...createEmptyInput(),
    earliestStartDate: '2027-03-01',
    latestStartDate: '2027-03-14',
  });
  assert.ok(result);
  assert.equal(result!.kind, 'dates');
  if (result!.kind === 'dates') {
    assert.equal(result.slackDays, 13);
    assert.equal(result.status, 'positive');
  }
}

{
  const r = computeDateSlack({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.slackDays, WORKED_EXAMPLE.outputs.slackDays);
  assert.equal(r.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(formatSlackValue(r), WORKED_EXAMPLE.outputs.formatted);
}

console.log('slack-time calculation.test.ts: ok');

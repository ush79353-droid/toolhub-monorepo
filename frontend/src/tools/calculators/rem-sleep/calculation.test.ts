import assert from 'node:assert/strict';
import {
  calculateRemSleep,
  formatMinutesAsClock,
  parseClockToMinutes,
} from './calculation';
import { createDefaultInput } from './types';
import { validateRemSleepInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(parseClockToMinutes('23:00'), 23 * 60);
assert.equal(formatMinutesAsClock(23 * 60 + 15 + 90), '00:45');

const r = calculateRemSleep({
  bedtimeMinutes: 23 * 60,
  latencyMinutes: 15,
  cycleCount: 5,
  cycleLengthMinutes: 90,
});
assert.equal(r.sleepOnsetLabel, '23:15');
assert.equal(r.wakeLabel, '06:45');
assert.equal(r.remEndLabels.length, 5);
assert.equal(r.remEndLabels[0], '00:45');
assert.equal(r.remEndLabels[4], '06:45');

const ok = validateRemSleepInput(createDefaultInput());
assert.equal(ok.isValid, true);
assert.equal(ok.result?.wakeLabel, '06:45');

{
  const example = calculateRemSleep({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.sleepOnsetLabel, WORKED_EXAMPLE.outputs.sleepOnsetLabel);
  assert.equal(example.wakeLabel, WORKED_EXAMPLE.outputs.wakeLabel);
  assert.equal(example.totalSleepMinutes, WORKED_EXAMPLE.outputs.totalSleepMinutes);
  assert.equal(example.remEndLabels.length, WORKED_EXAMPLE.outputs.remEndLabels.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.remEndLabels.length; i += 1) {
    assert.equal(example.remEndLabels[i], WORKED_EXAMPLE.outputs.remEndLabels[i]);
  }
}

console.log('rem-sleep calculation.test.ts: ok');

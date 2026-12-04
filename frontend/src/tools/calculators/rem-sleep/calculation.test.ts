import assert from 'node:assert/strict';
import {
  calculateRemSleep,
  formatMinutesAsClock,
  parseClockToMinutes,
} from './calculation';
import { createDefaultInput } from './types';
import { validateRemSleepInput } from './validation';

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

console.log('rem-sleep calculation.test.ts: ok');

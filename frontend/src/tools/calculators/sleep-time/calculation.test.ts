import assert from 'node:assert/strict';
import { calculateSleepTime } from './calculation';
import { createDefaultInput } from './types';
import { validateSleepTimeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Prompt fixture: 07:00 + 15 + 5×90 → 23:15
const r = calculateSleepTime({
  wakeMinutes: 7 * 60,
  latencyMinutes: 15,
  cycleMinutes: [90, 90, 90, 90, 90, 90],
});
const five = r.suggestions.find((s) => s.cycles === 5);
assert.ok(five);
assert.equal(five!.timeLabel, '23:15');

const three = r.suggestions.find((s) => s.cycles === 3);
assert.equal(three!.timeLabel, '02:15');

// Midnight wake, 15 + 4×90 = 375 → bedtime 17:45 previous calendar wrap
const mid = calculateSleepTime({
  wakeMinutes: 0,
  latencyMinutes: 15,
  cycleMinutes: [90, 90, 90, 90, 90, 90],
});
const four = mid.suggestions.find((s) => s.cycles === 4);
assert.equal(four!.timeLabel, '17:45');

assert.equal(validateSleepTimeInput(createDefaultInput()).isValid, false);

const ok = validateSleepTimeInput({
  ...createDefaultInput(),
  wakeTime: '07:00',
});
assert.equal(ok.isValid, true);
assert.equal(
  ok.result!.suggestions.find((s) => s.cycles === 5)!.timeLabel,
  '23:15',
);

{
  const we = calculateSleepTime({
    wakeMinutes: WORKED_EXAMPLE.inputs.wakeMinutes,
    latencyMinutes: WORKED_EXAMPLE.inputs.latencyMinutes,
    cycleMinutes: [...WORKED_EXAMPLE.inputs.cycleMinutes],
  });
  const primary = we.suggestions.find(
    (s) => s.cycles === WORKED_EXAMPLE.outputs.primaryCycles,
  );
  assert.ok(primary, 'worked example primary');
  assert.equal(primary.timeLabel, WORKED_EXAMPLE.outputs.primaryTimeLabel);
  assert.equal(primary.sleepMinutes, WORKED_EXAMPLE.outputs.primarySleepMinutes);
  assert.deepEqual(
    we.suggestions.map((s) => s.timeLabel),
    [...WORKED_EXAMPLE.outputs.suggestionTimeLabels],
  );
}

console.log('sleep-time calculation.test.ts: ok');

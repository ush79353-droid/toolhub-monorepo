import assert from 'node:assert/strict';
import { calculateSleepCycle } from './calculation';
import { createDefaultInput } from './types';
import { validateSleepCycleInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Wake 06:45 → bedtime suggestions for 5×90+15 = 23:00
const fromWake = calculateSleepCycle({
  mode: 'wake',
  clockMinutes: 6 * 60 + 45,
  latencyMinutes: 15,
  cycleLengthMinutes: 90,
});
const five = fromWake.suggestions.find((s) => s.cycles === 5);
assert.ok(five);
assert.equal(five!.timeLabel, '23:00');

const fromBed = calculateSleepCycle({
  mode: 'bedtime',
  clockMinutes: 23 * 60,
  latencyMinutes: 15,
  cycleLengthMinutes: 90,
});
const fiveWake = fromBed.suggestions.find((s) => s.cycles === 5);
assert.ok(fiveWake);
assert.equal(fiveWake!.timeLabel, '06:45');

assert.equal(validateSleepCycleInput(createDefaultInput()).isValid, false);

const ok = validateSleepCycleInput({
  ...createDefaultInput(),
  clockTime: '06:45',
});
assert.equal(ok.isValid, true);

{
  const r = calculateSleepCycle({ ...WORKED_EXAMPLE.inputs });
  const primary = r.suggestions.find(
    (s) => s.cycles === WORKED_EXAMPLE.outputs.primaryCycles,
  );
  assert.ok(primary, 'worked example primary');
  assert.equal(primary.timeLabel, WORKED_EXAMPLE.outputs.primaryTimeLabel);
  assert.equal(primary.sleepMinutes, WORKED_EXAMPLE.outputs.primarySleepMinutes);
  assert.deepEqual(
    r.suggestions.map((s) => s.timeLabel),
    [...WORKED_EXAMPLE.outputs.suggestionTimeLabels],
  );
}

console.log('sleep-cycle calculation.test.ts: ok');

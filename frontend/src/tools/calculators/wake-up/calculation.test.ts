import assert from 'node:assert/strict';
import { calculateWakeUp } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';
import { createDefaultInput } from './types';
import { validateWakeUpInput } from './validation';

// Sleep 23:00 → wake 05:15 / 06:45 / 08:15 for 4/5/6 cycles + 15 latency
const fromBed = calculateWakeUp({
  latencyMinutes: 15,
  cycleMinutes: [90, 90, 90, 90, 90, 90],
  bedtimeMinutes: 23 * 60,
  wakeMinutes: null,
  averageSleepHours: null,
});
assert.equal(
  fromBed.wakeSuggestions.find((s) => s.cycles === 4)!.timeLabel,
  '05:15',
);
assert.equal(
  fromBed.wakeSuggestions.find((s) => s.cycles === 5)!.timeLabel,
  '06:45',
);
assert.equal(
  fromBed.wakeSuggestions.find((s) => s.cycles === 6)!.timeLabel,
  '08:15',
);

const fromWake = calculateWakeUp({
  latencyMinutes: 15,
  cycleMinutes: [90, 90, 90, 90, 90, 90],
  bedtimeMinutes: null,
  wakeMinutes: 7 * 60,
  averageSleepHours: null,
});
assert.equal(
  fromWake.bedtimeSuggestions.find((s) => s.cycles === 5)!.timeLabel,
  '23:15',
);

assert.equal(validateWakeUpInput(createDefaultInput()).result, null);

const ok = validateWakeUpInput({
  ...createDefaultInput(),
  bedtime: '23:00',
});
assert.equal(ok.isValid, true);
assert.equal(
  ok.result!.wakeSuggestions.find((s) => s.cycles === 5)!.timeLabel,
  '06:45',
);

{
  const worked = calculateWakeUp({ ...WORKED_EXAMPLE.inputs });
  const primary = worked.wakeSuggestions.find(
    (s) => s.cycles === WORKED_EXAMPLE.outputs.primaryCycles,
  );
  assert.ok(primary, 'worked example primary');
  assert.equal(primary.timeLabel, WORKED_EXAMPLE.outputs.primaryTimeLabel);
  assert.equal(primary.sleepMinutes, WORKED_EXAMPLE.outputs.primarySleepMinutes);
  assert.deepEqual(
    worked.wakeSuggestions.map((s) => s.timeLabel),
    [...WORKED_EXAMPLE.outputs.suggestionTimeLabels],
  );
}

console.log('wake-up calculation.test.ts: ok');

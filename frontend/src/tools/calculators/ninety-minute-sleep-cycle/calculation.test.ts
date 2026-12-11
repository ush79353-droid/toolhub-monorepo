import assert from 'node:assert/strict';
import {
  buildWakeSuggestions,
  calculateNinetyMinuteSleepCycle,
  formatMinutesAsClock,
  mortalityForHours,
  parseClockToMinutes,
  sumCycleMinutes,
} from './calculation';
import { validateNinetyMinuteSleepCycleInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(parseClockToMinutes('23:00'), 23 * 60);
assert.equal(formatMinutesAsClock(23 * 60 + 15 + 5 * 90), '06:45');

const cycles = [90, 90, 90, 90, 90, 90];
assert.equal(sumCycleMinutes(cycles, 5), 450);

const wakes = buildWakeSuggestions(23 * 60, 15, cycles);
const five = wakes.find((w) => w.cycles === 5);
assert.ok(five);
assert.equal(five.timeLabel, '06:45');

const blank = validateNinetyMinuteSleepCycleInput(createDefaultInput());
assert.equal(blank.result?.wakeSuggestions.length, 0);
assert.equal(blank.result?.bedtimeSuggestions.length, 0);

const withBed = validateNinetyMinuteSleepCycleInput({
  ...createDefaultInput(),
  bedtime: '23:00',
});
assert.ok(withBed.result);
assert.equal(
  withBed.result.wakeSuggestions.find((w) => w.cycles === 5)?.timeLabel,
  '06:45'
);

const withWake = validateNinetyMinuteSleepCycleInput({
  ...createDefaultInput(),
  wakeTime: '06:45',
});
assert.equal(
  withWake.result?.bedtimeSuggestions.find((b) => b.cycles === 5)?.timeLabel,
  '23:00'
);

const custom = validateNinetyMinuteSleepCycleInput({
  ...createDefaultInput(),
  customCycles: true,
  cycleLengths: ['80', '90', '90', '90', '90', '90'],
  bedtime: '23:00',
});
assert.ok(custom.result);
assert.equal(
  custom.result.wakeSuggestions.find((w) => w.cycles === 3)?.timeLabel,
  formatMinutesAsClock(23 * 60 + 15 + 80 + 90 + 90)
);

assert.equal(mortalityForHours(7)?.percentIncrease, 0);
assert.equal(mortalityForHours(5)?.percentIncrease, 4);
assert.equal(mortalityForHours(9)?.percentIncrease, 21);
assert.equal(mortalityForHours(3), null);

const full = calculateNinetyMinuteSleepCycle({
  latencyMinutes: 15,
  cycleMinutes: cycles,
  bedtimeMinutes: 23 * 60,
  wakeMinutes: null,
  averageSleepHours: 5,
});
assert.equal(full.mortality?.percentIncrease, 4);

{
  const we = calculateNinetyMinuteSleepCycle(WORKED_EXAMPLE.inputs);
  const five = we.wakeSuggestions.find((w) => w.cycles === 5);
  assert.ok(five);
  assert.equal(five.timeLabel, WORKED_EXAMPLE.outputs.fiveCycleWakeTimeLabel);
  assert.ok(we.mortality);
  assert.equal(
    we.mortality.relativeRisk,
    WORKED_EXAMPLE.outputs.mortalityRelativeRisk,
  );
  assert.equal(
    we.mortality.percentIncrease,
    WORKED_EXAMPLE.outputs.mortalityPercentIncrease,
  );
}

console.log('ninety-minute-sleep-cycle calculation.test.ts: ok');

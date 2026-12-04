import assert from 'node:assert/strict';
import { calculateSleepCycle } from './calculation';
import { createDefaultInput } from './types';
import { validateSleepCycleInput } from './validation';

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

console.log('sleep-cycle calculation.test.ts: ok');

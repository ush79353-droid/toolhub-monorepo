import assert from 'node:assert/strict';
import {
  buildBedtimeSuggestions,
  calculateCircadian,
  formatMinutesAsClock,
  parseClockToMinutes,
} from './calculation';
import { validateCircadianInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(parseClockToMinutes('07:00'), 7 * 60);
assert.equal(formatMinutesAsClock(-15), '23:45');

// Wake 07:00, latency 15, 5×90 → bed = 07:00 − 15 − 450 = 23:15 previous day
const suggestions = buildBedtimeSuggestions(7 * 60, 15, Array(6).fill(90));
const five = suggestions.find((s) => s.cycles === 5);
assert.equal(five?.bedtimeLabel, '23:15');

const valid = validateCircadianInput({
  ...createDefaultInput(),
  wakeTime: '07:00',
});
assert.equal(valid.isValid, true);
assert.equal(valid.result?.bedtimeSuggestions.length, 4);

const blank = validateCircadianInput(createDefaultInput());
assert.equal(blank.result, null);

{
  const example = calculateCircadian({
    wakeMinutes: WORKED_EXAMPLE.inputs.wakeMinutes,
    latencyMinutes: WORKED_EXAMPLE.inputs.latencyMinutes,
    cycleMinutes: [...WORKED_EXAMPLE.inputs.cycleMinutes],
  });
  assert.equal(
    example.bedtimeSuggestions.length,
    WORKED_EXAMPLE.outputs.bedtimeSuggestions.length,
  );
  for (let i = 0; i < WORKED_EXAMPLE.outputs.bedtimeSuggestions.length; i += 1) {
    const actual = example.bedtimeSuggestions[i]!;
    const expected = WORKED_EXAMPLE.outputs.bedtimeSuggestions[i]!;
    assert.equal(actual.cycles, expected.cycles);
    assert.equal(actual.sleepMinutes, expected.sleepMinutes);
    assert.equal(actual.totalMinutes, expected.totalMinutes);
    assert.equal(actual.bedtimeLabel, expected.bedtimeLabel);
  }
}

console.log('circadian-rhythm calculation.test.ts: ok');

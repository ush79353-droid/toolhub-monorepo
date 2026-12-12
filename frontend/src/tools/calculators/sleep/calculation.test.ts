import assert from 'node:assert/strict';
import {
  calculateCycle,
  calculateLength,
  formatMinutes12,
  formatMinutes24,
  parse12HourClock,
  parseDurationMinutes,
} from './calculation';
import {
  createBlankCycleInput,
  createBlankLengthInput,
  createDefaultCycleInput,
  createDefaultLengthInput,
  createDefaultSettings,
  type CycleInput,
  type LengthInput,
} from './types';
import {
  clearCycleCalculator,
  clearLengthCalculator,
  evaluateCycle,
  evaluateLength,
  validateSettingsDraft,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const settings = createDefaultSettings();

function wake6am(partial: Partial<CycleInput> = {}): CycleInput {
  return {
    ...createDefaultCycleInput(),
    mode: 'wake',
    clock: { hour: '6', minute: '00', meridiem: 'AM' },
    ...partial,
  };
}

function bed10pm(partial: Partial<CycleInput> = {}): CycleInput {
  return {
    ...createDefaultCycleInput(),
    mode: 'bedtime',
    clock: { hour: '10', minute: '00', meridiem: 'PM' },
    ...partial,
  };
}

// TEST 1 — wake 6:00 AM → bedtimes 6/5/4 cycles
{
  const r = calculateCycle(wake6am(), settings);
  const by = Object.fromEntries(r.suggestions.map((s) => [s.cycles, s]));
  assert.equal(by[6]?.timeLabel12, '8:45 PM');
  assert.equal(by[5]?.timeLabel12, '10:15 PM');
  assert.equal(by[4]?.timeLabel12, '11:45 PM');
  assert.ok(by[6]!.dayDelta <= 0);
}

// TEST 2 — bedtime 10:00 PM → wakes 4/5/6
{
  const r = calculateCycle(bed10pm(), settings);
  const by = Object.fromEntries(r.suggestions.map((s) => [s.cycles, s]));
  assert.equal(by[4]?.timeLabel12, '4:15 AM');
  assert.equal(by[5]?.timeLabel12, '5:45 AM');
  assert.equal(by[6]?.timeLabel12, '7:15 AM');
  assert.equal(by[4]?.dayDelta, 1);
}

// TEST 3 — custom cycle length 85
{
  const custom = { ...settings, cycleLengthMinutes: 85 };
  const r = calculateCycle(wake6am(), custom);
  const four = r.suggestions.find((s) => s.cycles === 4)!;
  // 6:00 − 15 − 340 = 00:05 previous? 360-20 wait: 4*85=340 +15=355
  // 6:00 AM - 355 min = 00:05 AM same/prev? 6*60=360; 360-355=5 → 12:05 AM
  assert.equal(four.timeLabel12, '12:05 AM');
}

// TEST 4 — custom latency 20
{
  const custom = { ...settings, latencyMinutes: 20 };
  const r = calculateCycle(wake6am(), custom);
  const four = r.suggestions.find((s) => s.cycles === 4)!;
  // 6:00 − 20 − 360 = 11:40 PM
  assert.equal(four.timeLabel12, '11:40 PM');
}

// TEST 5 — midnight crossing (already in tests 1–2)
{
  const r = calculateCycle(wake6am(), settings);
  assert.ok(r.suggestions.some((s) => s.dayDelta === -1 || s.timeLabel12.includes('PM')));
  const bed = calculateCycle(bed10pm(), settings);
  assert.ok(bed.suggestions.every((s) => s.dayDelta === 1));
}

// TEST 6 — AM/PM + 24h labels
{
  assert.equal(parse12HourClock({ hour: '6', minute: '00', meridiem: 'AM' }), 360);
  assert.equal(parse12HourClock({ hour: '10', minute: '00', meridiem: 'PM' }), 22 * 60);
  assert.equal(formatMinutes12(360), '6:00 AM');
  assert.equal(formatMinutes24(360), '06:00');
  assert.equal(formatMinutes12(22 * 60 + 45), '10:45 PM');
}

// TEST 7 — length wake 6 AM, 7h30 → 10:30 PM previous
{
  const input: LengthInput = {
    ...createDefaultLengthInput(),
    mode: 'wake',
    clock: { hour: '6', minute: '00', meridiem: 'AM' },
    durationHours: '7',
    durationMinutes: '30',
  };
  const r = calculateLength(input);
  assert.equal(r.primaryValue12, '10:30 PM');
  assert.equal(r.dayDelta, -1);
}

// TEST 8 — length bed 10 PM, 8h → 6 AM next
{
  const input: LengthInput = {
    ...createDefaultLengthInput(),
    mode: 'bedtime',
    clock: { hour: '10', minute: '00', meridiem: 'PM' },
    durationHours: '8',
    durationMinutes: '0',
  };
  const r = calculateLength(input);
  assert.equal(r.primaryValue12, '6:00 AM');
  assert.equal(r.dayDelta, 1);
}

// TEST 9 — 7h45
{
  const input: LengthInput = {
    ...createDefaultLengthInput(),
    mode: 'wake',
    clock: { hour: '6', minute: '00', meridiem: 'AM' },
    durationHours: '7',
    durationMinutes: '45',
  };
  const r = calculateLength(input);
  assert.equal(r.primaryValue12, '10:15 PM');
  assert.equal(parseDurationMinutes('7', '45'), 7 * 60 + 45);
}

// TEST 10 — invalid input
{
  assert.equal(parse12HourClock({ hour: '13', minute: '00', meridiem: 'AM' }), null);
  assert.equal(parseDurationMinutes('25', '0'), null);
  assert.equal(parseDurationMinutes('7', '60'), null);
  const bad = evaluateLength({
    ...createDefaultLengthInput(),
    durationHours: '99',
    durationMinutes: '0',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.durationHours || bad.errors.form);
}

// TEST 11 — clear independent
{
  assert.equal(clearCycleCalculator().clock.hour, '');
  assert.equal(clearLengthCalculator().durationHours, '');
  assert.notEqual(createBlankCycleInput().clock.hour, createDefaultCycleInput().clock.hour);
  assert.notEqual(
    createBlankLengthInput().durationHours,
    createDefaultLengthInput().durationHours,
  );
}

// TEST 12 — settings persistence affects calc
{
  const draft = validateSettingsDraft({
    cycleLengthMinutes: '90',
    latencyMinutes: '15',
    minCycles: '4',
    maxCycles: '6',
  });
  assert.equal(draft.errors, null);
  assert.ok(draft.settings);
  const r = calculateCycle(wake6am(), draft.settings!);
  assert.equal(r.suggestions.length, 3);
  assert.ok(!r.suggestions.some((s) => s.cycles === 3));

  const again = evaluateCycle(wake6am(), {
    cycleLengthMinutes: 90,
    latencyMinutes: 20,
    minCycles: 4,
    maxCycles: 6,
  });
  assert.equal(again.result?.suggestions.find((s) => s.cycles === 4)?.timeLabel12, '11:40 PM');
}

{
  const r = calculateCycle(
    {
      ...createDefaultCycleInput(),
      mode: WORKED_EXAMPLE.inputs.mode,
      clock: { ...WORKED_EXAMPLE.inputs.clock },
    },
    { ...WORKED_EXAMPLE.inputs.settings },
  );
  const primary = r.suggestions.find(
    (s) => s.cycles === WORKED_EXAMPLE.outputs.primaryCycles,
  );
  assert.ok(primary, 'worked example primary');
  assert.equal(primary.timeLabel12, WORKED_EXAMPLE.outputs.primaryTimeLabel12);
  assert.equal(primary.sleepLabel, WORKED_EXAMPLE.outputs.primarySleepLabel);
  assert.deepEqual(
    r.suggestions.map((s) => s.timeLabel12),
    [...WORKED_EXAMPLE.outputs.suggestionTimeLabels12],
  );
}

console.log('sleep calculation.test.ts: ok');

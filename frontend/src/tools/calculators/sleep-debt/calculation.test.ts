import assert from 'node:assert/strict';
import {
  calculateSleepDebt,
  sleptHoursBetween,
  durationToHours,
  parseClockToMinutes,
} from './calculation';
import { createDefaultInput, WEEKDAYS } from './types';
import { validateSleepDebtInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Desired 7.5 × 7 = 52.5; all seven days = 7.5 → debt 0
const fullWeek = Object.fromEntries(WEEKDAYS.map((d) => [d, 7.5])) as Record<
  (typeof WEEKDAYS)[number],
  number | null
>;
const zeroDebt = calculateSleepDebt({
  dayHours: fullWeek,
  desiredHoursPerNight: 7.5,
  helperHours: null,
});
assert.equal(zeroDebt.weeklyActualHours, 52.5);
assert.equal(zeroDebt.weeklyRequiredHours, 52.5);
assert.equal(zeroDebt.sleepDebtHours, 0);
assert.equal(zeroDebt.averageHoursPerDay, 7.5);
assert.equal(zeroDebt.isSurplus, false);

// One deficient day: Mon 5, others 7.5 → actual 5+45=50; debt 2.5
const deficient = { ...fullWeek, monday: 5 };
const def = calculateSleepDebt({
  dayHours: deficient,
  desiredHoursPerNight: 7.5,
  helperHours: null,
});
assert.equal(def.weeklyActualHours, 50);
assert.equal(def.sleepDebtHours, 2.5);

// Surplus: all 8h vs desired 7.5 → debt −3.5
const surplusDays = Object.fromEntries(WEEKDAYS.map((d) => [d, 8])) as Record<
  (typeof WEEKDAYS)[number],
  number | null
>;
const sur = calculateSleepDebt({
  dayHours: surplusDays,
  desiredHoursPerNight: 7.5,
  helperHours: null,
});
assert.equal(sur.sleepDebtHours, -3.5);
assert.equal(sur.isSurplus, true);

// Overnight helper 23:00 → 07:00 = 8h
assert.equal(sleptHoursBetween(23 * 60, 7 * 60), 8);
assert.equal(sleptHoursBetween(22 * 60, 6 * 60 + 30), 8.5);

// Same-day 01:00 → 09:00 = 8h
assert.equal(sleptHoursBetween(60, 9 * 60), 8);

assert.equal(durationToHours(90, 'minutes'), 1.5);
assert.equal(parseClockToMinutes('7:30'), 7 * 60 + 30);
assert.equal(parseClockToMinutes('25:00'), null);

// Empty defaults → no result
assert.equal(validateSleepDebtInput(createDefaultInput()).result, null);

const withMon = createDefaultInput();
withMon.days.monday = '6';
const v = validateSleepDebtInput(withMon);
assert.equal(v.isValid, true);
assert.ok(v.result);
assert.equal(v.result!.weeklyActualHours, 6);
assert.equal(v.result!.sleepDebtHours, 52.5 - 6);

// Helper alone — shows slept hours, no weekly debt panel
const helperOnly = createDefaultInput();
helperOnly.bedtime = '23:00';
helperOnly.wakeTime = '07:00';
const h = validateSleepDebtInput(helperOnly);
assert.equal(h.isValid, true);
assert.equal(h.result!.helperHours, 8);
assert.equal(h.result!.hasWeeklyData, false);

{
  const r = calculateSleepDebt({
    dayHours: { ...WORKED_EXAMPLE.inputs.dayHours },
    desiredHoursPerNight: WORKED_EXAMPLE.inputs.desiredHoursPerNight,
    helperHours: WORKED_EXAMPLE.inputs.helperHours,
  });
  assert.equal(r.averageHoursPerDay, WORKED_EXAMPLE.outputs.averageHoursPerDay);
  assert.equal(r.weeklyActualHours, WORKED_EXAMPLE.outputs.weeklyActualHours);
  assert.equal(
    r.weeklyRequiredHours,
    WORKED_EXAMPLE.outputs.weeklyRequiredHours,
  );
  assert.equal(r.sleepDebtHours, WORKED_EXAMPLE.outputs.sleepDebtHours);
  assert.equal(r.isSurplus, WORKED_EXAMPLE.outputs.isSurplus);
}

console.log('sleep-debt calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addHoursToTime,
  buildBetweenResult,
  buildConvertResult,
  buildWeeklyResult,
  calculateTimeDifference,
  decimalHoursToTime,
  timeToDecimalHours,
  toDecimalHours,
} from './calculation';
import { createEmptyInput, defaultDay } from './types';
import { evaluateHours } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hours-calculator', () => {
  it('adds hours and crosses midnight', () => {
    const same = addHoursToTime('09:30', 5, 45);
    assert.equal(same.clock, '15:15');
    assert.equal(same.daysAhead, 0);

    const over = addHoursToTime('22:00', 5, 0);
    assert.equal(over.clock, '03:00');
    assert.equal(over.daysAhead, 1);

    const long = addHoursToTime('08:00', 30, 0);
    assert.equal(long.daysAhead, 1);
    assert.equal(long.clock, '14:00');
  });

  it('converts units and decimal hours', () => {
    assert.equal(toDecimalHours('hours', 2.75), 2.75);
    assert.equal(toDecimalHours('minutes', 150), 2.5);
    assert.equal(toDecimalHours('seconds', 7200), 2);
    assert.equal(toDecimalHours('days', 1), 24);
    assert.deepEqual(decimalHoursToTime(2.75), { hours: 2, minutes: 45 });
    assert.equal(timeToDecimalHours(2, 30), 2.5);

    const r = buildConvertResult('hours', 'minutes', 2, 0, 0);
    assert.match(r.primaryLabel, /120/);
  });

  it('time difference same-day and overnight', () => {
    assert.equal(calculateTimeDifference('09:00', '17:30', true), 510);
    assert.equal(calculateTimeDifference('22:00', '06:00', true), 480);
    assert.equal(calculateTimeDifference('09:00', '09:00', true), 0);

    const between = buildBetweenResult('08:30', '16:45', true);
    assert.equal(between.duration?.totalMinutes, 495);
    assert.equal(between.duration?.decimalHours, 8.25);
  });

  it('rejects overnight when disabled', () => {
    assert.throws(() => calculateTimeDifference('22:00', '06:00', false));
  });

  it('weekly working hours with breaks', () => {
    const input = createEmptyInput();
    // Mon–Fri 09–17 with 60m break = 7h × 5 = 35h
    const r = buildWeeklyResult(input.week);
    assert.equal(r.duration?.totalMinutes, 35 * 60);
    assert.match(r.primaryLabel, /35 hour/);
  });

  it('disabled days excluded', () => {
    const week = createEmptyInput().week;
    for (const d of Object.keys(week) as (keyof typeof week)[]) {
      week[d] = defaultDay(false);
    }
    week.monday = defaultDay(true);
    const r = buildWeeklyResult(week);
    assert.equal(r.duration?.totalMinutes, 7 * 60);
  });

  it('evaluation between default', () => {
    const ok = evaluateHours(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.mode, 'between');
    assert.equal(ok.result!.duration?.totalMinutes, 510);
  });

  it('validation missing times', () => {
    const bad = evaluateHours({
      ...createEmptyInput(),
      betweenStart: '',
      betweenEnd: '',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.betweenStart);
  });

  it('worked example matches engine', () => {
    const example = addHoursToTime(
      WORKED_EXAMPLE.inputs.startHhMm,
      WORKED_EXAMPLE.inputs.hours,
      WORKED_EXAMPLE.inputs.minutes
    );
    assert.equal(example.clock, WORKED_EXAMPLE.outputs.clock);
    assert.equal(example.daysAhead, WORKED_EXAMPLE.outputs.daysAhead);
    assert.equal(example.endMinutes, WORKED_EXAMPLE.outputs.endMinutes);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDaysOld, isValidDate } from './calculation';
import { evaluateDaysOld } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-old calculation', () => {
  it('worked example Sep 15 1987 → Jan 20 2021', () => {
    const r = calculateDaysOld('1987-09-15', '2021-01-20', 'days');
    assert.equal(r.totalDays, 12181);
    assert.equal(r.calendarYears, 33);
    assert.equal(r.calendarMonths, 4);
    assert.equal(r.calendarDaysRemainder, 5);
    assert.match(r.primaryLabel, /12,181 days/);
  });

  it('same day → 0 days', () => {
    const r = calculateDaysOld('2000-01-01', '2000-01-01', 'days');
    assert.equal(r.totalDays, 0);
  });

  it('one-day and one-year spans', () => {
    assert.equal(
      calculateDaysOld('2026-01-01', '2026-01-02', 'days').totalDays,
      1
    );
    const y = calculateDaysOld('2025-03-01', '2026-03-01', 'years');
    assert.equal(y.selectedValue, 1);
    assert.equal(y.totalDays, 365);
  });

  it('weeks unit with remainder', () => {
    const r = calculateDaysOld('2026-01-01', '2026-01-10', 'weeks');
    assert.equal(r.completeWeeks, 1);
    assert.equal(r.remainingDays, 2);
  });

  it('months unit uses completed calendar months', () => {
    const r = calculateDaysOld('2024-01-15', '2025-04-15', 'months');
    assert.equal(r.totalMonths, 15);
    assert.equal(r.selectedValue, 15);
  });

  it('leap day included; Feb 29 birthday accepted in leap year', () => {
    assert.equal(isValidDate('2020-02-29'), true);
    const r = calculateDaysOld('2020-02-29', '2021-03-01', 'days');
    assert.ok(r.totalDays >= 366);
  });

  it('validation: future DOB, current before DOB, happy path', () => {
    const future = evaluateDaysOld({
      dateOfBirth: '2999-01-01',
      currentDate: '2026-01-01',
      unit: 'days',
    });
    assert.ok(future.errors.dateOfBirth);

    const before = evaluateDaysOld({
      dateOfBirth: '2000-01-10',
      currentDate: '2000-01-01',
      unit: 'days',
    });
    assert.ok(before.errors.currentDate);

    const ok = evaluateDaysOld({
      dateOfBirth: '1987-09-15',
      currentDate: '2021-01-20',
      unit: 'days',
    });
    assert.equal(ok.result?.totalDays, 12181);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysOld(
      WORKED_EXAMPLE.inputs.dateOfBirth,
      WORKED_EXAMPLE.inputs.currentDate,
      WORKED_EXAMPLE.inputs.unit
    );
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.completeWeeks, WORKED_EXAMPLE.outputs.completeWeeks);
    assert.equal(worked.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(worked.calendarYears, WORKED_EXAMPLE.outputs.calendarYears);
    assert.equal(worked.calendarMonths, WORKED_EXAMPLE.outputs.calendarMonths);
    assert.equal(
      worked.calendarDaysRemainder,
      WORKED_EXAMPLE.outputs.calendarDaysRemainder
    );
    assert.equal(worked.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
    assert.equal(worked.selectedValue, WORKED_EXAMPLE.outputs.selectedValue);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
    assert.equal(worked.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(
      worked.currentDateLabel,
      WORKED_EXAMPLE.outputs.currentDateLabel
    );
  });
});

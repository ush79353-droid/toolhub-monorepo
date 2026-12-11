import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCalendarDuration,
  calculateExclusiveDays,
  calculateInclusiveDays,
  countLeapDays,
  getDateToDateResult,
  isLeapYear,
  isValidCalendarDate,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDateToDate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('date-to-date', () => {
  it('validates calendar dates', () => {
    assert.equal(isValidCalendarDate('2026-01-01'), true);
    assert.equal(isValidCalendarDate('2026-02-30'), false);
    assert.equal(isValidCalendarDate(''), false);
  });

  it('leap year rules', () => {
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2000), true);
  });

  it('one year difference Jan 1 2026 → Jan 1 2027', () => {
    const d = calculateCalendarDuration('2026-01-01', '2027-01-01');
    assert.deepEqual(d, { years: 1, months: 0, days: 0 });
    assert.equal(calculateExclusiveDays('2026-01-01', '2027-01-01'), 365);
  });

  it('one month Jan 1 → Feb 1 2027', () => {
    const d = calculateCalendarDuration('2027-01-01', '2027-02-01');
    assert.deepEqual(d, { years: 0, months: 1, days: 0 });
    assert.equal(calculateExclusiveDays('2027-01-01', '2027-02-01'), 31);
  });

  it('two months spanning leap Feb 2028', () => {
    const d = calculateCalendarDuration('2028-01-01', '2028-03-01');
    assert.deepEqual(d, { years: 0, months: 2, days: 0 });
    assert.equal(calculateExclusiveDays('2028-01-01', '2028-03-01'), 60);
  });

  it('month-end Jan 31 → Feb 28 2027', () => {
    const d = calculateCalendarDuration('2027-01-31', '2027-02-28');
    assert.equal(d.years, 0);
    assert.equal(d.months, 0);
    assert.equal(d.days, 28);
  });

  it('same-day exclusive and inclusive', () => {
    assert.equal(calculateExclusiveDays('2026-06-15', '2026-06-15'), 0);
    assert.equal(calculateInclusiveDays('2026-06-15', '2026-06-15'), 1);
  });

  it('include end date adds one day only to totals', () => {
    const ex = getDateToDateResult('2026-01-01', '2026-01-11', false);
    const inc = getDateToDateResult('2026-01-01', '2026-01-11', true);
    assert.equal(ex.years, inc.years);
    assert.equal(ex.months, inc.months);
    assert.equal(ex.days, inc.days);
    assert.equal(ex.totalDays, 10);
    assert.equal(inc.totalDays, 11);
    assert.equal(inc.totalHours, 11 * 24);
    assert.equal(inc.totalMinutes, 11 * 1440);
  });

  it('weeks and remaining days', () => {
    const r = getDateToDateResult('2026-01-01', '2026-01-18', false);
    assert.equal(r.totalDays, 17);
    assert.equal(r.totalWeeks, 2);
    assert.equal(r.remainingDays, 3);
  });

  it('reversed dates normalize duration without silent wrong sign', () => {
    const r = getDateToDateResult('2027-01-01', '2026-01-01', false);
    assert.equal(r.datesReversed, true);
    assert.deepEqual(
      { years: r.years, months: r.months, days: r.days },
      { years: 1, months: 0, days: 0 }
    );
    assert.equal(r.totalDays, 365);
  });

  it('counts leap days in exclusive and inclusive intervals', () => {
    assert.equal(countLeapDays('2024-02-01', '2024-03-01', false), 1);
    assert.equal(countLeapDays('2024-02-29', '2024-03-01', false), 1);
    assert.equal(countLeapDays('2024-03-01', '2024-03-02', false), 0);
    assert.equal(countLeapDays('2024-02-28', '2024-02-29', false), 0);
    assert.equal(countLeapDays('2024-02-28', '2024-02-29', true), 1);
  });

  it('multi-leap span', () => {
    const r = getDateToDateResult('2020-01-01', '2029-01-01', false);
    assert.equal(r.years, 9);
    assert.ok(r.leapDays >= 2);
    assert.equal(r.crossesLeapYear, true);
  });

  it('validation missing and invalid', () => {
    const blank = evaluateDateToDate(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.startDate);
    assert.ok(blank.errors.endDate);

    const bad = evaluateDateToDate({
      ...createEmptyInput('2026-01-01'),
      endDate: '2026-02-30',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.endDate);

    const ok = evaluateDateToDate(createEmptyInput('2026-03-01'));
    assert.ok(ok.result);
    assert.equal(ok.result!.years, 0);
    assert.equal(ok.result!.totalDays, 0);
  });

  it('weekdays and month names present', () => {
    const r = getDateToDateResult('2026-01-01', '2026-07-04', false);
    assert.ok(r.startWeekday.length > 0);
    assert.ok(r.endWeekday.length > 0);
    assert.equal(r.startMonth, 'January');
    assert.equal(r.endMonth, 'July');
  });

  it('worked example', () => {
    const duration = calculateCalendarDuration(
      WORKED_EXAMPLE.inputs.startDate,
      WORKED_EXAMPLE.inputs.endDate,
    );
    assert.equal(duration.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(duration.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(duration.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(
      calculateExclusiveDays(
        WORKED_EXAMPLE.inputs.startDate,
        WORKED_EXAMPLE.inputs.endDate,
      ),
      WORKED_EXAMPLE.outputs.exclusiveDays,
    );
    const full = getDateToDateResult(
      WORKED_EXAMPLE.inputs.startDate,
      WORKED_EXAMPLE.inputs.endDate,
      false,
    );
    assert.equal(full.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});

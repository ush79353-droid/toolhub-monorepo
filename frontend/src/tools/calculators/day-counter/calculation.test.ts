import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getDayCounterResult,
  getDaysBetween,
  getExclusiveDays,
  getInclusiveDays,
  isValidCalendarDate,
  isWorkingDay,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  DEFAULT_WORKING_DAYS,
} from './types';
import { evaluateDayCounter } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('day-counter', () => {
  it('validates calendar dates', () => {
    assert.equal(isValidCalendarDate('2027-01-01'), true);
    assert.equal(isValidCalendarDate('2027-02-30'), false);
  });

  it('exclusive and inclusive day counts', () => {
    assert.equal(getExclusiveDays('2027-01-01', '2027-01-05'), 4);
    assert.equal(getInclusiveDays('2027-01-01', '2027-01-05'), 5);
    assert.equal(getDaysBetween('2027-01-01', '2027-01-05', false), 4);
    assert.equal(getDaysBetween('2027-01-01', '2027-01-05', true), 5);
  });

  it('same-day exclusive and inclusive', () => {
    assert.equal(getExclusiveDays('2027-01-05', '2027-01-05'), 0);
    assert.equal(getInclusiveDays('2027-01-05', '2027-01-05'), 1);
  });

  it('weeks and remaining days', () => {
    const r = getDayCounterResult(
      '2026-01-01',
      '2026-01-18',
      false,
      'weeks',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalDays, 17);
    assert.equal(r.completedWeeks, 2);
    assert.equal(r.remainingDays, 3);
    assert.equal(r.resultValue, 2);
  });

  it('one year calendar duration', () => {
    const r = getDayCounterResult(
      '2026-01-01',
      '2027-01-01',
      false,
      'years',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalYears, 1);
    assert.equal(r.totalMonths, 12);
    assert.equal(r.totalDays, 365);
    assert.equal(r.resultValue, 1);
  });

  it('leap year interval day count', () => {
    assert.equal(getExclusiveDays('2024-01-01', '2025-01-01'), 366);
  });

  it('reversed dates normalize duration', () => {
    const r = getDayCounterResult(
      '2027-01-05',
      '2027-01-01',
      false,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.datesReversed, true);
    assert.equal(r.totalDays, 4);
  });

  it('Mon–Fri exclusive working days = 4', () => {
    // 2027-01-04 Mon … 2027-01-08 Fri
    const r = getDayCounterResult(
      '2027-01-04',
      '2027-01-08',
      false,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalDays, 4);
    assert.equal(r.workingDaysCount, 4);
  });

  it('Mon–Fri inclusive working days = 5', () => {
    const r = getDayCounterResult(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalDays, 5);
    assert.equal(r.workingDaysCount, 5);
  });

  it('weekend exclusion and Saturday as working day', () => {
    assert.equal(
      isWorkingDay('2027-01-09', DEFAULT_WORKING_DAYS, true),
      false
    ); // Sat
    assert.equal(
      isWorkingDay('2027-01-09', [...DEFAULT_WORKING_DAYS, 'saturday'], false),
      true
    );
  });

  it('holiday on weekday excludes once; weekend holiday not double-counted', () => {
    const withHoliday = getDayCounterResult(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      true,
      ['2027-01-06'], // Wed
      []
    );
    assert.equal(withHoliday.workingDaysCount, 4);
    assert.equal(withHoliday.holidayDays, 1);

    const weekendHoliday = getDayCounterResult(
      '2027-01-04',
      '2027-01-10',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      true,
      ['2027-01-09'], // Sat
      []
    );
    assert.equal(weekendHoliday.holidayDays, 0);
  });

  it('custom exclusion dedupes with holiday', () => {
    const r = getDayCounterResult(
      '2027-01-04',
      '2027-01-08',
      true,
      'days',
      DEFAULT_WORKING_DAYS,
      true,
      true,
      ['2027-01-06'],
      ['2027-01-06', '2027-01-07']
    );
    assert.equal(r.holidayDays, 1);
    assert.equal(r.customExcludedDays, 1);
    assert.equal(r.workingDaysCount, 3);
  });

  it('unit switching months', () => {
    const r = getDayCounterResult(
      '2027-01-01',
      '2027-03-01',
      false,
      'months',
      DEFAULT_WORKING_DAYS,
      true,
      false,
      [],
      []
    );
    assert.equal(r.totalMonths, 2);
    assert.equal(r.resultValue, 2);
  });

  it('validation missing dates', () => {
    const blank = evaluateDayCounter(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.fromDate);
    assert.ok(blank.errors.toDate);

    const ok = evaluateDayCounter(createEmptyInput('2027-01-01'));
    assert.ok(ok.result);
    assert.equal(ok.result!.totalDays, 0);
  });

  it('worked example matches engine', () => {
    const worked = getDayCounterResult(
      WORKED_EXAMPLE.inputs.fromIso,
      WORKED_EXAMPLE.inputs.toIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
      WORKED_EXAMPLE.inputs.unit,
      WORKED_EXAMPLE.inputs.workingDays,
      WORKED_EXAMPLE.inputs.excludeWeekends,
      WORKED_EXAMPLE.inputs.excludeHolidays,
      WORKED_EXAMPLE.inputs.holidays,
      WORKED_EXAMPLE.inputs.customExcludedDates
    );
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.completedWeeks, WORKED_EXAMPLE.outputs.completedWeeks);
    assert.equal(worked.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(
      worked.workingDaysCount,
      WORKED_EXAMPLE.outputs.workingDaysCount
    );
    assert.equal(worked.weekendDays, WORKED_EXAMPLE.outputs.weekendDays);
    assert.equal(worked.resultValue, WORKED_EXAMPLE.outputs.resultValue);
    assert.equal(worked.resultLabel, WORKED_EXAMPLE.outputs.resultLabel);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.fromDateLabel, WORKED_EXAMPLE.outputs.fromDateLabel);
    assert.equal(worked.toDateLabel, WORKED_EXAMPLE.outputs.toDateLabel);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getDayOfWeekResult,
  getWeekday,
  getWeekdayIndex,
  isLeapYear,
  isValidCalendarDate,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDayOfWeek } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('day-of-the-week-calculator', () => {
  it('maps fixture dates to weekdays', () => {
    assert.equal(getWeekday('2000-01-01'), 'Saturday');
    assert.equal(getWeekday('2024-01-01'), 'Monday');
    assert.equal(getWeekday('2024-04-08'), 'Monday');
    assert.equal(getWeekday('2024-02-29'), 'Thursday');
    assert.equal(getWeekday('2024-12-31'), 'Tuesday');
    assert.equal(getWeekday('2025-01-01'), 'Wednesday');
    assert.equal(getWeekday('2026-12-04'), 'Friday');
  });

  it('UTC weekday index matches mapping', () => {
    assert.equal(getWeekdayIndex('2026-12-04'), 5); // Friday
    assert.equal(getWeekdayIndex('2000-01-01'), 6); // Saturday
  });

  it('leap year rules and Feb 29 validation', () => {
    assert.equal(isLeapYear(2000), true);
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(isValidCalendarDate('2024-02-29'), true);
    assert.equal(isValidCalendarDate('2025-02-29'), false);
    assert.equal(isValidCalendarDate('2026-13-01'), false);
    assert.equal(isValidCalendarDate('2026-04-31'), false);
  });

  it('rejects invalid and empty dates without rollover', () => {
    assert.equal(isValidCalendarDate('2024-02-30'), false);
    assert.equal(isValidCalendarDate(''), false);
    assert.equal(isValidCalendarDate('not-a-date'), false);
  });

  it('result package', () => {
    const r = getDayOfWeekResult('2026-12-04');
    assert.equal(r.weekday, 'Friday');
    assert.equal(r.weekdayIndex, 5);
    assert.equal(r.selectedDateLabel, 'December 4, 2026');
    assert.equal(r.isLeapYear, false);
  });

  it('validation accepts defaults and rejects blank', () => {
    const ok = evaluateDayOfWeek(createEmptyInput('2024-04-08'));
    assert.equal(ok.result?.weekday, 'Monday');
    const blank = evaluateDayOfWeek(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.selectedDate);
  });

  it('worked example matches engine', () => {
    const worked = getDayOfWeekResult(WORKED_EXAMPLE.inputs.selectedIso);
    assert.equal(
      worked.selectedDateLabel,
      WORKED_EXAMPLE.outputs.selectedDateLabel
    );
    assert.equal(worked.weekday, WORKED_EXAMPLE.outputs.weekday);
    assert.equal(worked.weekdayIndex, WORKED_EXAMPLE.outputs.weekdayIndex);
    assert.equal(worked.year, WORKED_EXAMPLE.outputs.year);
    assert.equal(worked.month, WORKED_EXAMPLE.outputs.month);
    assert.equal(worked.day, WORKED_EXAMPLE.outputs.day);
    assert.equal(worked.isLeapYear, WORKED_EXAMPLE.outputs.isLeapYear);
  });
});

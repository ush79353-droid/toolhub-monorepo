import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getCurrentLocalDate,
  getDayOfYear,
  getDayOfYearResult,
  getDaysInYear,
  getDaysRemaining,
  getPresentDateInfo,
  isLeapYear,
  isValidCalendarDate,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDayOfYear } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('day-of-the-year', () => {
  it('validates dates including Feb 29', () => {
    assert.equal(isValidCalendarDate('2024-02-29'), true);
    assert.equal(isValidCalendarDate('2025-02-29'), false);
    assert.equal(isValidCalendarDate('2026-13-01'), false);
  });

  it('leap year rules', () => {
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2000), true);
    assert.equal(isLeapYear(2100), false);
    assert.equal(isLeapYear(2400), true);
    assert.equal(getDaysInYear(2024), 366);
    assert.equal(getDaysInYear(2025), 365);
  });

  it('day numbers for common boundaries', () => {
    assert.equal(getDayOfYear('2026-01-01'), 1);
    assert.equal(getDayOfYear('2026-01-31'), 31);
    assert.equal(getDayOfYear('2026-02-01'), 32);
    assert.equal(getDayOfYear('2026-02-28'), 59);
    assert.equal(getDayOfYear('2024-02-29'), 60);
    assert.equal(getDayOfYear('2026-03-01'), 60);
    assert.equal(getDayOfYear('2024-03-01'), 61);
    assert.equal(getDayOfYear('2026-06-30'), 181);
    assert.equal(getDayOfYear('2026-07-01'), 182);
    assert.equal(getDayOfYear('2026-12-30'), 364);
    assert.equal(getDayOfYear('2026-12-31'), 365);
    assert.equal(getDayOfYear('2024-12-31'), 366);
  });

  it('days remaining', () => {
    assert.equal(getDaysRemaining('2026-01-01'), 364);
    assert.equal(getDaysRemaining('2027-03-01'), 305);
    assert.equal(getDaysRemaining('2026-12-24'), 7);
    assert.equal(getDaysRemaining('2026-12-30'), 1);
    assert.equal(getDaysRemaining('2026-12-31'), 0);
  });

  it('result package and progress', () => {
    const r = getDayOfYearResult('2026-12-24');
    assert.equal(r.dayOfYear, 358);
    assert.equal(r.totalDaysInYear, 365);
    assert.equal(r.daysRemaining, 7);
    assert.equal(r.isLeapYear, false);
    assert.equal(r.progressPercent, Math.round((358 / 365) * 1000) / 10);
    assert.ok(r.weekday.length > 0);
  });

  it('historical March 16 1977', () => {
    const r = getDayOfYearResult('1977-03-16');
    assert.equal(r.dayOfYear, 75);
    assert.equal(r.totalDaysInYear, 365);
  });

  it('present date info uses local today', () => {
    const today = getCurrentLocalDate();
    const present = getPresentDateInfo(today);
    assert.equal(present.dateIso, today);
    assert.equal(present.dayOfYear, getDayOfYear(today));
  });

  it('validation', () => {
    const blank = evaluateDayOfYear(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.selectedDate);

    const ok = evaluateDayOfYear(createEmptyInput('2026-01-01'));
    assert.ok(ok.result);
    assert.equal(ok.result!.dayOfYear, 1);
  });

  it('worked example matches engine', () => {
    const worked = getDayOfYearResult(WORKED_EXAMPLE.inputs.selectedIso);
    assert.equal(
      worked.selectedDateLabel,
      WORKED_EXAMPLE.outputs.selectedDateLabel
    );
    assert.equal(worked.weekday, WORKED_EXAMPLE.outputs.weekday);
    assert.equal(worked.dayOfYear, WORKED_EXAMPLE.outputs.dayOfYear);
    assert.equal(
      worked.totalDaysInYear,
      WORKED_EXAMPLE.outputs.totalDaysInYear
    );
    assert.equal(worked.daysRemaining, WORKED_EXAMPLE.outputs.daysRemaining);
    assert.equal(worked.daysElapsed, WORKED_EXAMPLE.outputs.daysElapsed);
    assert.equal(worked.isLeapYear, WORKED_EXAMPLE.outputs.isLeapYear);
    assert.equal(worked.year, WORKED_EXAMPLE.outputs.year);
    assert.ok(
      Math.abs(worked.progressPercent - WORKED_EXAMPLE.outputs.progressPercent) <
        1e-6
    );
    assert.equal(worked.ordinalLabel, WORKED_EXAMPLE.outputs.ordinalLabel);
    assert.equal(worked.remainingLabel, WORKED_EXAMPLE.outputs.remainingLabel);
  });
});

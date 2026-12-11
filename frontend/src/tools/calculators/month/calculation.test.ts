import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCompleteMonths,
  calculateMonthsBetweenDates,
  calculateRemainingDays,
  getCalendarMonthDifference,
  isLeapYear,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMonth } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('month-calculator', () => {
  it('January 1 → February 1 = 1 month', () => {
    assert.equal(calculateCompleteMonths('2026-01-01', '2026-02-01'), 1);
    assert.equal(calculateRemainingDays('2026-01-01', '2026-02-01'), 0);
  });

  it('January 1 → February 15 = 1 month + 14 days', () => {
    assert.equal(calculateCompleteMonths('2026-01-01', '2026-02-15'), 1);
    assert.equal(calculateRemainingDays('2026-01-01', '2026-02-15'), 14);
  });

  it('January 15 → February 14 = 0 months + 30 days', () => {
    assert.equal(calculateCompleteMonths('2026-01-15', '2026-02-14'), 0);
    assert.equal(calculateRemainingDays('2026-01-15', '2026-02-14'), 30);
  });

  it('January 1 → July 1 = 6 months', () => {
    const r = calculateMonthsBetweenDates('2026-01-01', '2026-07-01');
    assert.equal(r.completeMonths, 6);
    assert.equal(r.remainingDays, 0);
  });

  it('partial: Jan 15 → Jul 20 = 6 months + 5 days', () => {
    const r = calculateMonthsBetweenDates('2026-01-15', '2026-07-20');
    assert.equal(r.completeMonths, 6);
    assert.equal(r.remainingDays, 5);
  });

  it('same dates = 0', () => {
    const r = calculateMonthsBetweenDates('2026-03-10', '2026-03-10');
    assert.equal(r.completeMonths, 0);
    assert.equal(r.remainingDays, 0);
    assert.equal(r.isReverse, false);
  });

  it('reverse range flagged', () => {
    const r = calculateMonthsBetweenDates('2026-07-01', '2026-01-01');
    assert.equal(r.isReverse, true);
    assert.equal(r.completeMonths, 6);
  });

  it('year boundary Dec → Jan', () => {
    assert.equal(calculateCompleteMonths('2025-12-01', '2026-01-01'), 1);
  });

  it('Jan 31 → Feb 28 non-leap', () => {
    const r = calculateMonthsBetweenDates('2025-01-31', '2025-02-28');
    assert.equal(r.completeMonths, 0);
    assert.ok(r.remainingDays >= 28);
  });

  it('Jan 31 → Feb 29 leap', () => {
    const r = calculateMonthsBetweenDates('2024-01-31', '2024-02-29');
    assert.equal(r.completeMonths, 0);
    assert.equal(r.remainingDays, 29);
  });

  it('leap year fixtures', () => {
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(isLeapYear(2000), true);
    assert.equal(isLeapYear(1900), false);
  });

  it('calendar month index', () => {
    assert.equal(getCalendarMonthDifference('2026-01-15', '2026-07-01'), 6);
  });

  it('validation empty / invalid', () => {
    assert.equal(evaluateMonth(createEmptyInput()).result, null);
    const bad = evaluateMonth({ startDate: 'nope', endDate: '2026-01-01' });
    assert.ok(bad.errors.startDate);
  });
});

{
  const example = calculateMonthsBetweenDates(
    WORKED_EXAMPLE.inputs.startIso,
    WORKED_EXAMPLE.inputs.endIso,
  );
  assert.equal(example.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(example.completeMonths, WORKED_EXAMPLE.outputs.completeMonths);
  assert.equal(example.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
  assert.equal(example.totalCalendarMonths, WORKED_EXAMPLE.outputs.totalCalendarMonths);
  assert.equal(example.isReverse, WORKED_EXAMPLE.outputs.isReverse);
  assert.equal(example.startDate, WORKED_EXAMPLE.outputs.startDate);
  assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
  assert.equal(example.startLabel, WORKED_EXAMPLE.outputs.startLabel);
  assert.equal(example.endLabel, WORKED_EXAMPLE.outputs.endLabel);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}

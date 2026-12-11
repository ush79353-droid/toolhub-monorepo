import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addCalendarDays,
  calculateCompleteMonths,
  calculateMonthsBetweenTwoDates,
  getCalendarMonthDifference,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMonthsBetweenTwoDates } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('months-between-two-dates-calculator', () => {
  it('Jan 1 → Jun 1 2022 = 5 complete months', () => {
    assert.equal(calculateCompleteMonths('2022-01-01', '2022-06-01'), 5);
    const r = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2022-06-01',
      false
    );
    assert.equal(r.completeMonths, 5);
    assert.equal(r.remainingDays, 0);
    assert.equal(r.totalMonths, 5);
  });

  it('Jan 15 → Jun 15 2022 = 5 complete months', () => {
    assert.equal(calculateCompleteMonths('2022-01-15', '2022-06-15'), 5);
  });

  it('Jan 1 → Jan 31 2022 = 0 complete months', () => {
    const r = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2022-01-31',
      false
    );
    assert.equal(r.completeMonths, 0);
    assert.equal(r.remainingDays, 30);
    assert.ok(Math.abs(r.totalMonths - 30 / 31) < 1e-10);
  });

  it('Jan 1 2022 → Jan 1 2023 = 12 months', () => {
    const r = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2023-01-01',
      false
    );
    assert.equal(r.completeMonths, 12);
    assert.equal(r.totalMonths, 12);
  });

  it('Jan 1 2024 → Jan 1 2025 = 12 months', () => {
    assert.equal(calculateCompleteMonths('2024-01-01', '2025-01-01'), 12);
  });

  it('Jan 1 → Jun 29 2022 ≈ 5 + 28/30', () => {
    const r = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2022-06-29',
      false
    );
    assert.equal(r.completeMonths, 5);
    assert.equal(r.remainingDays, 28);
    assert.equal(r.referenceMonthDays, 30);
    assert.ok(Math.abs(r.totalMonths - (5 + 28 / 30)) < 1e-10);
  });

  it('include end date advances To by one day', () => {
    const exclusive = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2022-06-29',
      false
    );
    const inclusive = calculateMonthsBetweenTwoDates(
      '2022-01-01',
      '2022-06-29',
      true
    );
    assert.equal(inclusive.effectiveToIso, '2022-06-30');
    assert.equal(inclusive.remainingDays, exclusive.remainingDays + 1);
  });

  it('same day exclusive = 0; inclusive = 1/daysInMonth', () => {
    const ex = calculateMonthsBetweenTwoDates(
      '2022-03-10',
      '2022-03-10',
      false
    );
    assert.equal(ex.totalMonths, 0);
    const inc = calculateMonthsBetweenTwoDates(
      '2022-03-10',
      '2022-03-10',
      true
    );
    assert.equal(inc.completeMonths, 0);
    assert.equal(inc.remainingDays, 1);
    assert.equal(inc.referenceMonthDays, 31);
    assert.ok(Math.abs(inc.totalMonths - 1 / 31) < 1e-10);
  });

  it('Jan 31 → Feb 28 non-leap = 0 complete (exact-age)', () => {
    const r = calculateMonthsBetweenTwoDates(
      '2025-01-31',
      '2025-02-28',
      false
    );
    assert.equal(r.completeMonths, 0);
    assert.ok(r.remainingDays >= 28);
  });

  it('addCalendarDays UTC-safe', () => {
    assert.equal(addCalendarDays('2022-01-31', 1), '2022-02-01');
    assert.equal(addCalendarDays('2024-02-28', 1), '2024-02-29');
  });

  it('calendar month index', () => {
    assert.equal(getCalendarMonthDifference('2022-01-01', '2022-06-01'), 5);
  });

  it('validation rejects To before From', () => {
    const { errors, result } = evaluateMonthsBetweenTwoDates({
      fromDate: '2022-06-01',
      toDate: '2022-01-01',
      includeEndDate: false,
    });
    assert.ok(errors.toDate);
    assert.equal(result, null);
  });

  it('empty dates error', () => {
    const { errors, result } = evaluateMonthsBetweenTwoDates(
      createEmptyInput()
    );
    assert.ok(errors.fromDate);
    assert.ok(errors.toDate);
    assert.equal(result, null);
  });
});

{
  const example = calculateMonthsBetweenTwoDates(
    WORKED_EXAMPLE.inputs.fromIso,
    WORKED_EXAMPLE.inputs.toIso,
    WORKED_EXAMPLE.inputs.includeEndDate,
  );
  assert.equal(example.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(example.completeMonths, WORKED_EXAMPLE.outputs.completeMonths);
  assert.equal(example.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
  assert.equal(example.referenceMonthDays, WORKED_EXAMPLE.outputs.referenceMonthDays);
  assert.equal(example.fractionalMonths, WORKED_EXAMPLE.outputs.fractionalMonths);
  assert.equal(example.includeEndDate, WORKED_EXAMPLE.outputs.includeEndDate);
  assert.equal(example.effectiveToIso, WORKED_EXAMPLE.outputs.effectiveToIso);
  assert.equal(example.fromDateIso, WORKED_EXAMPLE.outputs.fromDateIso);
  assert.equal(example.toDateIso, WORKED_EXAMPLE.outputs.toDateIso);
  assert.equal(example.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
  assert.equal(example.toLabel, WORKED_EXAMPLE.outputs.toLabel);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}

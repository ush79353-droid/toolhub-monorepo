import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCalendarDays,
  calculateDecimalYears,
  calculateYearsBetweenTwoDates,
  formatDecimalYears,
  isLeapYear,
} from './calculation';
import { AVERAGE_GREGORIAN_YEAR_DAYS, createEmptyInput } from './types';
import { evaluateYearsBetweenTwoDates } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('years-between-two-dates-calculator', () => {
  it('reference: Jul 1 2022 → Jan 1 2025 = 915 days ≈ 2.5051 yrs', () => {
    const days = calculateCalendarDays('2022-07-01', '2025-01-01', false);
    assert.equal(days, 915);
    const r = calculateYearsBetweenTwoDates(
      '2022-07-01',
      '2025-01-01',
      false
    );
    assert.equal(r.totalDays, 915);
    assert.ok(Math.abs(r.decimalYears - 915 / 365.25) < 1e-12);
    assert.equal(formatDecimalYears(r.decimalYears), '2.5051');
  });

  it('standard year Jan 1 2023 → Jan 1 2024 = 365 days ≈ 0.9993', () => {
    const r = calculateYearsBetweenTwoDates(
      '2023-01-01',
      '2024-01-01',
      false
    );
    assert.equal(r.totalDays, 365);
    assert.ok(Math.abs(r.decimalYears - 365 / 365.25) < 1e-12);
    assert.equal(formatDecimalYears(r.decimalYears), '0.9993');
    assert.equal(r.completedYears, 1);
  });

  it('leap year Jan 1 2024 → Jan 1 2025 = 366 days ≈ 1.0021', () => {
    assert.equal(isLeapYear(2024), true);
    const r = calculateYearsBetweenTwoDates(
      '2024-01-01',
      '2025-01-01',
      false
    );
    assert.equal(r.totalDays, 366);
    assert.ok(Math.abs(r.decimalYears - 366 / 365.25) < 1e-12);
    assert.equal(formatDecimalYears(r.decimalYears), '1.0021');
    assert.equal(r.completedYears, 1);
  });

  it('same dates exclusive = 0', () => {
    const r = calculateYearsBetweenTwoDates(
      '2024-01-01',
      '2024-01-01',
      false
    );
    assert.equal(r.totalDays, 0);
    assert.equal(r.decimalYears, 0);
    assert.equal(r.completedYears, 0);
  });

  it('include end date: Jan 1 → Jan 2 = 2 days', () => {
    const r = calculateYearsBetweenTwoDates(
      '2024-01-01',
      '2024-01-02',
      true
    );
    assert.equal(r.totalDays, 2);
    assert.ok(Math.abs(r.decimalYears - 2 / 365.25) < 1e-12);
  });

  it('include end date does not add a full year', () => {
    const ex = calculateYearsBetweenTwoDates(
      '2023-01-01',
      '2024-01-01',
      false
    );
    const inc = calculateYearsBetweenTwoDates(
      '2023-01-01',
      '2024-01-01',
      true
    );
    assert.equal(inc.totalDays, ex.totalDays + 1);
    assert.ok(inc.decimalYears - ex.decimalYears < 0.01);
  });

  it('Jan 1 2023 → Jul 1 2025 = 30 completed months', () => {
    const r = calculateYearsBetweenTwoDates(
      '2023-01-01',
      '2025-07-01',
      false
    );
    assert.equal(r.completedMonths, 30);
    assert.equal(r.completedYears, 2);
  });

  it('Jan 1 2013 → Jan 1 2025 = 12 completed years', () => {
    const r = calculateYearsBetweenTwoDates(
      '2013-01-01',
      '2025-01-01',
      false
    );
    assert.equal(r.completedYears, 12);
    assert.equal(r.totalDays, calculateCalendarDays('2013-01-01', '2025-01-01', false));
    assert.ok(
      Math.abs(r.decimalYears - calculateDecimalYears(r.totalDays)) < 1e-12
    );
  });

  it('other units: weeks and hours from day count', () => {
    const r = calculateYearsBetweenTwoDates(
      '2024-01-01',
      '2024-01-15',
      false
    );
    assert.equal(r.totalDays, 14);
    assert.equal(r.totalWeeks, 2);
    assert.equal(r.remainingDaysAfterWeeks, 0);
    assert.equal(r.totalHours, 14 * 24);
  });

  it('rejects reverse ranges in evaluate', () => {
    const { errors, result } = evaluateYearsBetweenTwoDates({
      fromDate: '2025-01-01',
      toDate: '2024-01-01',
      includeEndDate: false,
      otherUnitsOpen: false,
    });
    assert.ok(errors.toDate);
    assert.equal(result, null);
  });

  it('missing dates produce validation errors', () => {
    const { errors, result } = evaluateYearsBetweenTwoDates(
      createEmptyInput()
    );
    assert.ok(errors.fromDate || errors.toDate);
    assert.equal(result, null);
  });

  it('AVERAGE_GREGORIAN_YEAR_DAYS is 365.25', () => {
    assert.equal(AVERAGE_GREGORIAN_YEAR_DAYS, 365.25);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateYearsBetweenTwoDates(
      WORKED_EXAMPLE.inputs.fromDateIso,
      WORKED_EXAMPLE.inputs.toDateIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
    );
    assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.ok(
      Math.abs(example.decimalYears - WORKED_EXAMPLE.outputs.decimalYears) <
        1e-6,
    );
    assert.equal(
      formatDecimalYears(example.decimalYears),
      WORKED_EXAMPLE.outputs.decimalYearsDisplay,
    );
    assert.equal(example.completedYears, WORKED_EXAMPLE.outputs.completedYears);
    assert.equal(
      example.completedMonths,
      WORKED_EXAMPLE.outputs.completedMonths,
    );
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  anniversaryInYear,
  calculateAge,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  getDaysInMonth,
  getWeekdayOfBirth,
  getZodiacSign,
  isLeapYear,
  isValidDate,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateAge } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('age', () => {
  it('leap year detection and days in month', () => {
    assert.equal(isLeapYear(2000), true);
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2025), false);
    assert.equal(getDaysInMonth(2024, 2), 29);
    assert.equal(getDaysInMonth(2025, 2), 28);
    assert.equal(getDaysInMonth(2025, 4), 30);
    assert.equal(getDaysInMonth(2025, 1), 31);
  });

  it('rejects impossible calendar dates', () => {
    assert.equal(isValidDate('2025-02-29'), false);
    assert.equal(isValidDate('2024-02-29'), true);
    assert.equal(isValidDate('2025-04-31'), false);
  });

  it('same day → 0y 0m 0d; exclusive days 0; inclusive 1', () => {
    assert.deepEqual(calculateExactAge('1998-06-15', '1998-06-15'), {
      years: 0,
      months: 0,
      days: 0,
    });
    assert.equal(calculateTotalDays('1998-06-15', '1998-06-15', false), 0);
    assert.equal(calculateTotalDays('1998-06-15', '1998-06-15', true), 1);
  });

  it('one day / one month / one year after birth', () => {
    assert.deepEqual(calculateExactAge('2000-01-01', '2000-01-02'), {
      years: 0,
      months: 0,
      days: 1,
    });
    assert.deepEqual(calculateExactAge('2000-01-15', '2000-02-15'), {
      years: 0,
      months: 1,
      days: 0,
    });
    assert.deepEqual(calculateExactAge('2000-01-15', '2001-01-15'), {
      years: 1,
      months: 0,
      days: 0,
    });
  });

  it('fixture: 1998-06-15 → 2026-11-27 = 28y 5m 12d', () => {
    assert.deepEqual(calculateExactAge('1998-06-15', '2026-11-27'), {
      years: 28,
      months: 5,
      days: 12,
    });
  });

  it('month-end edges (day-borrow convention)', () => {
    assert.deepEqual(calculateExactAge('2024-01-31', '2024-02-28'), {
      years: 0,
      months: 0,
      days: 28,
    });
    // Jan 31 → Mar 1 (leap): 30 exclusive calendar days → 0y 0m 30d
    assert.deepEqual(calculateExactAge('2024-01-31', '2024-03-01'), {
      years: 0,
      months: 0,
      days: 30,
    });
    assert.deepEqual(calculateExactAge('2024-03-31', '2024-04-30'), {
      years: 0,
      months: 0,
      days: 30,
    });
    assert.deepEqual(calculateExactAge('2024-08-31', '2024-09-30'), {
      years: 0,
      months: 0,
      days: 30,
    });
  });

  it('Feb 29 birth and leap span', () => {
    assert.deepEqual(calculateExactAge('2016-02-29', '2017-02-28'), {
      years: 0,
      months: 11,
      days: 30,
    });
    assert.deepEqual(calculateExactAge('2016-02-29', '2020-02-29'), {
      years: 4,
      months: 0,
      days: 0,
    });
    assert.deepEqual(anniversaryInYear(2, 29, 2025), { month: 3, day: 1 });
    assert.deepEqual(anniversaryInYear(2, 29, 2024), { month: 2, day: 29 });
  });

  it('future and historical ages', () => {
    assert.deepEqual(calculateExactAge('1998-06-15', '2030-06-15'), {
      years: 32,
      months: 0,
      days: 0,
    });
    assert.deepEqual(calculateExactAge('1998-06-15', '2020-06-15'), {
      years: 22,
      months: 0,
      days: 0,
    });
  });

  it('total days include leap day; weeks/hours follow day count', () => {
    const days = calculateTotalDays('2024-02-28', '2024-03-01', false);
    assert.equal(days, 2); // 28→29→1
    const { result } = evaluateAge({
      birthDate: '2024-01-01',
      calculationDate: '2024-01-08',
      includeEndDate: false,
      resultFormat: 'weeks',
      detailsOpen: true,
    });
    assert.ok(result);
    assert.equal(result.totalDays, 7);
    assert.equal(result.totalWeeks, 1);
    assert.equal(result.totalHours, 168);
  });

  it('next birthday today / already passed / year boundary', () => {
    const today = calculateNextBirthday('2000-06-15', '2026-06-15');
    assert.equal(today.daysUntil, 0);
    assert.equal(today.ageTurning, 26);

    const passed = calculateNextBirthday('2000-01-10', '2026-06-15');
    assert.equal(passed.iso, '2027-01-10');
    assert.ok(passed.daysUntil > 0);

    const feb29 = calculateNextBirthday('2000-02-29', '2025-03-02');
    assert.equal(feb29.iso, '2026-03-01');
  });

  it('weekday and zodiac', () => {
    // 1998-06-15 was a Monday (UTC)
    assert.equal(getWeekdayOfBirth('1998-06-15'), 'Monday');
    assert.equal(getZodiacSign('1998-06-15'), 'Gemini');
  });

  it('evaluate rejects empty / before birth; accepts fixture', () => {
    const empty = evaluateAge(createBlankInput('2026-11-27'));
    assert.equal(empty.result, null);
    assert.ok(empty.errors.birthDate);

    const bad = evaluateAge({
      ...createEmptyInput('1990-01-01'),
      birthDate: '2000-01-01',
    });
    assert.equal(bad.result, null);

    const ok = evaluateAge(createEmptyInput('2026-11-27'));
    assert.ok(ok.result);
    assert.equal(ok.result.exactAge.years, 28);
    assert.equal(ok.result.exactAge.months, 5);
    assert.equal(ok.result.exactAge.days, 12);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateAge(
      WORKED_EXAMPLE.inputs.birthIso,
      WORKED_EXAMPLE.inputs.calcIso,
      WORKED_EXAMPLE.inputs.includeEndDate,
      WORKED_EXAMPLE.inputs.resultFormat,
    );
    assert.equal(example.exactAge.years, WORKED_EXAMPLE.outputs.years);
    assert.equal(example.exactAge.months, WORKED_EXAMPLE.outputs.months);
    assert.equal(example.exactAge.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.ok(
      Math.abs(example.decimalYearsApprox - WORKED_EXAMPLE.outputs.decimalYearsApprox) < 1e-6,
    );
  });
});


import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  anniversaryInYearFeb28,
  calculateBirthday,
  calculateBirthdayMilestone,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  validateBirthTime,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateBirthday } from './validation';

describe('birthday', () => {
  it('exact age fixture Jan 15 2000 → Dec 3 2026', () => {
    const age = calculateExactAge('2000-01-15', '2026-12-03');
    assert.equal(age.years, 26);
    assert.equal(age.months, 10);
    assert.equal(age.days, 18);
    const r = calculateBirthday(
      '2000-01-15',
      '2026-12-03',
      'years-months-days',
      false
    );
    assert.equal(r.years, 26);
    assert.equal(r.months, 10);
    assert.equal(r.days, 18);
    assert.equal(r.totalMonths, 26 * 12 + 10);
    assert.equal(r.nextBirthdayIso, '2027-01-15');
    assert.equal(r.isBirthdayToday, false);
  });

  it('birthday today / day after / before in year', () => {
    const today = calculateBirthday(
      '1990-06-15',
      '2026-06-15',
      'years',
      false
    );
    assert.equal(today.isBirthdayToday, true);
    assert.equal(today.daysUntilNextBirthday, 0);
    assert.equal(today.years, 36);

    const after = calculateBirthday(
      '1990-06-15',
      '2026-06-16',
      'years',
      false
    );
    assert.equal(after.nextBirthdayIso, '2027-06-15');
    assert.ok(after.daysUntilNextBirthday > 300);

    const before = calculateBirthday(
      '1990-06-15',
      '2026-06-01',
      'years',
      false
    );
    assert.equal(before.nextBirthdayIso, '2026-06-15');
    assert.equal(before.daysUntilNextBirthday, 14);
  });

  it('totals weeks days hours without time precision', () => {
    const r = calculateBirthday('2000-01-01', '2000-01-11', 'days', false);
    assert.equal(r.totalDays, 10);
    assert.equal(r.totalWeeks, 1);
    assert.equal(r.weekRemainderDays, 3);
    assert.equal(r.totalHours, 240);
    assert.equal(r.totalMinutes, 14400);
  });

  it('Feb 29 → Feb 28 in non-leap; leap year keeps Feb 29', () => {
    assert.deepEqual(anniversaryInYearFeb28(2, 29, 2025), {
      month: 2,
      day: 28,
    });
    assert.deepEqual(anniversaryInYearFeb28(2, 29, 2024), {
      month: 2,
      day: 29,
    });
    const next = calculateNextBirthday('2000-02-29', '2025-01-01');
    assert.equal(next.iso, '2025-02-28');
    const leapNext = calculateNextBirthday('2000-02-29', '2024-01-01');
    assert.equal(leapNext.iso, '2024-02-29');
    assert.equal(calculateBirthdayMilestone('2000-02-29', 25), '2025-02-28');
  });

  it('time precision elapsed vs noon / fixed now', () => {
    const noon = new Date(2020, 0, 10, 12, 0, 0, 0).getTime();
    const r = calculateBirthday(
      '2020-01-10',
      '2020-01-10',
      'hours',
      true,
      { hours: 9, minutes: 0, seconds: 0 },
      noon
    );
    // as-of is not "today" relative to real clock — wait, localTodayIso() is real today
    // so for 2020-01-10 !== today → uses noon vs 09:00 = 3 hours
    assert.equal(r.totalHours, 3);
    assert.equal(r.totalMinutes, 180);
  });

  it('validation rejects empty, future, ref before birth, bad time', () => {
    assert.equal(validateBirthTime('').ok, false);
    assert.equal(validateBirthTime('25:00').ok, false);
    assert.equal(validateBirthTime('09:30').ok, true);

    const blank = evaluateBirthday(createBlankInput('2026-12-03'), '2026-12-03');
    assert.equal(blank.result, null);
    assert.ok(blank.errors.birthDate);

    const future = evaluateBirthday(
      { ...createEmptyInput('2026-12-03'), birthDate: '2099-01-01' },
      '2026-12-03'
    );
    assert.equal(future.result, null);

    const before = evaluateBirthday(
      {
        ...createEmptyInput('2026-12-03'),
        birthDate: '2000-01-15',
        referenceDate: '1999-01-01',
      },
      '2026-12-03'
    );
    assert.equal(before.result, null);

    const missingTime = evaluateBirthday(
      {
        ...createEmptyInput('2026-12-03'),
        includeTime: true,
        birthTime: '',
      },
      '2026-12-03'
    );
    assert.equal(missingTime.result, null);
    assert.ok(missingTime.errors.birthTime);

    const ok = evaluateBirthday(
      createEmptyInput('2026-12-03'),
      '2026-12-03'
    );
    assert.ok(ok.result);
    assert.equal(ok.result!.years, 26);
  });

  it('unit selector changes primary label', () => {
    const months = calculateBirthday(
      '2000-01-15',
      '2026-12-03',
      'months',
      false
    );
    assert.match(months.primaryLabel, /months/);
    assert.equal(months.totalMonths, 322);
  });

  it('Dec–Jan transition day count', () => {
    assert.equal(calculateTotalDays('2025-12-31', '2026-01-01', false), 1);
  });
});

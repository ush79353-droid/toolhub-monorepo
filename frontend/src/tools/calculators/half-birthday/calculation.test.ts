import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addCalendarMonths,
  getHalfBirthday,
  getHalfBirthdayResult,
  getNextBirthday,
  getNextHalfBirthday,
  halfBirthdayInYear,
  isValidBirthDate,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHalfBirthday } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('half-birthday', () => {
  it('adds six calendar months', () => {
    assert.equal(getHalfBirthday('2026-03-15'), '2026-09-15');
    assert.equal(getHalfBirthday('2026-10-15'), '2027-04-15');
    assert.equal(getHalfBirthday('2026-01-31'), '2026-07-31');
    assert.equal(addCalendarMonths('2026-08-31', 6), '2027-02-28');
    assert.equal(addCalendarMonths('2023-08-31', 6), '2024-02-29');
  });

  it('half birthday month/day pattern with Feb clamp', () => {
    assert.deepEqual(halfBirthdayInYear(3, 15, 2026), {
      month: 9,
      day: 15,
      iso: '2026-09-15',
    });
    assert.deepEqual(halfBirthdayInYear(10, 15, 2026), {
      month: 4,
      day: 15,
      iso: '2026-04-15',
    });
    assert.equal(halfBirthdayInYear(8, 31, 2027).iso, '2027-02-28');
    assert.equal(halfBirthdayInYear(8, 31, 2024).iso, '2024-02-29');
    assert.equal(halfBirthdayInYear(2, 29, 2026).iso, '2026-08-29');
  });

  it('next half birthday before and after occurrence', () => {
    const before = getNextHalfBirthday('2000-03-15', '2026-01-01');
    assert.equal(before.iso, '2026-09-15');

    const after = getNextHalfBirthday('2000-03-15', '2026-10-01');
    assert.equal(after.iso, '2027-09-15');

    const oct = getNextHalfBirthday('2000-10-15', '2026-01-01');
    assert.equal(oct.iso, '2026-04-15');

    const octAfter = getNextHalfBirthday('2000-10-15', '2026-05-01');
    assert.equal(octAfter.iso, '2027-04-15');
  });

  it('next birthday and same-day half', () => {
    const bday = getNextBirthday('2000-06-15', '2026-01-01');
    assert.equal(bday.iso, '2026-06-15');

    const past = getNextBirthday('2000-06-15', '2026-07-01');
    assert.equal(past.iso, '2027-06-15');

    const todayHalf = getNextHalfBirthday('2000-03-15', '2026-09-15');
    assert.equal(todayHalf.iso, '2026-09-15');
    assert.equal(todayHalf.daysUntil, 0);
  });

  it('rejects future birth dates', () => {
    assert.equal(isValidBirthDate('2099-01-01', '2026-12-03'), false);
    const evaled = evaluateHalfBirthday(
      { birthDate: '2099-01-01' },
      '2026-12-03'
    );
    assert.equal(evaled.result, null);
    assert.ok(evaled.errors.birthDate);
  });

  it('full result package', () => {
    const r = getHalfBirthdayResult('2000-03-15', '2026-12-03');
    assert.equal(r.nextHalfBirthdayIso, '2027-09-15');
    assert.equal(r.nextBirthdayIso, '2027-03-15');
    assert.match(r.contextualMessage, /September 15, 2027/);
  });

  it('validation empty', () => {
    const blank = evaluateHalfBirthday(createEmptyInput(), '2026-12-03');
    assert.equal(blank.result, null);
    assert.ok(blank.errors.birthDate);
  });

  it('worked example matches engine', () => {
    assert.equal(
      getHalfBirthday(WORKED_EXAMPLE.inputs.birthIso),
      WORKED_EXAMPLE.outputs.halfBirthday,
    );
  });
});

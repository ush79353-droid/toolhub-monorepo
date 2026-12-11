import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateChronologicalAge,
  calculateExactAge,
  calculateNextBirthday,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateChronologicalAge } from './validation';

describe('chronological-age', () => {
  it('fixture Mar 15 2000 → Nov 29 2025 = 25y 8m 14d', () => {
    const age = calculateExactAge('2000-03-15', '2025-11-29');
    assert.equal(age.years, 25);
    assert.equal(age.months, 8);
    assert.equal(age.days, 14);
    const r = calculateChronologicalAge('2000-03-15', '2025-11-29');
    assert.equal(r.years, 25);
    assert.equal(r.months, 8);
    assert.equal(r.days, 14);
    assert.equal(r.totalMonths, 25 * 12 + 8);
    assert.ok(r.totalDays > 9000);
    assert.equal(r.nextBirthdayIso, '2026-03-15');
  });

  it('same day / birthday today / before birthday in year', () => {
    const born = calculateChronologicalAge('2026-12-03', '2026-12-03');
    assert.equal(born.years, 0);
    assert.equal(born.months, 0);
    assert.equal(born.days, 0);
    assert.equal(born.isBirthdayToday, true);

    const onBday = calculateChronologicalAge('2000-06-15', '2026-06-15');
    assert.equal(onBday.years, 26);
    assert.equal(onBday.isBirthdayToday, true);
    assert.equal(onBday.daysUntilBirthday, 0);

    const before = calculateChronologicalAge('2000-06-15', '2026-06-01');
    assert.equal(before.nextBirthdayIso, '2026-06-15');
    assert.equal(before.daysUntilBirthday, 14);
  });

  it('Feb 29 next birthday → Mar 1 in non-leap year', () => {
    const next = calculateNextBirthday('2000-02-29', '2025-01-01');
    assert.equal(next.iso, '2025-03-01');
    const leap = calculateNextBirthday('2000-02-29', '2024-01-01');
    assert.equal(leap.iso, '2024-02-29');
  });

  it('month-end borrow across shorter months', () => {
    // Jan 31 → Mar 1 2020: after Feb borrow → 0y 0m 30d
    const r = calculateChronologicalAge('2020-01-31', '2020-03-01');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 30);
  });

  it('validation rejects empty, future DOB, comparison before birth', () => {
    const blank = evaluateChronologicalAge(
      createBlankInput('2026-12-03'),
      '2026-12-03'
    );
    assert.equal(blank.result, null);
    assert.ok(blank.errors.dateOfBirth);

    const future = evaluateChronologicalAge(
      { ...createEmptyInput('2026-12-03'), dateOfBirth: '2099-01-01' },
      '2026-12-03'
    );
    assert.equal(future.result, null);

    const before = evaluateChronologicalAge(
      {
        ...createEmptyInput('2026-12-03'),
        dateOfBirth: '2000-03-15',
        comparisonDate: '1999-01-01',
      },
      '2026-12-03'
    );
    assert.equal(before.result, null);

    const ok = evaluateChronologicalAge(
      {
        ...createEmptyInput('2025-11-29'),
        dateOfBirth: '2000-03-15',
        comparisonDate: '2025-11-29',
      },
      '2026-12-03'
    );
    assert.ok(ok.result);
    assert.equal(ok.result!.years, 25);
    assert.equal(ok.result!.months, 8);
    assert.equal(ok.result!.days, 14);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateChronologicalAge(
    WORKED_EXAMPLE.inputs.dateOfBirth,
    WORKED_EXAMPLE.inputs.comparisonDate
  );
  assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(r.months, WORKED_EXAMPLE.outputs.months);
  assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(r.nextBirthdayIso, WORKED_EXAMPLE.outputs.nextBirthdayIso);
  assert.equal(r.daysUntilBirthday, WORKED_EXAMPLE.outputs.daysUntilBirthday);
  assert.equal(r.dateOfBirthLabel, WORKED_EXAMPLE.outputs.dateOfBirthLabel);
  assert.equal(r.comparisonDateLabel, WORKED_EXAMPLE.outputs.comparisonDateLabel);
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addCalendarMonthsClamped,
  calculateBabyAge,
  calculateCompletedWeeks,
  calculateWeeksAndDays,
  generateBabyMonthCalendar,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateBabyAge } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('baby-age', () => {
  it('exact age fixture Oct 10 2025 → Dec 3 2026', () => {
    const r = calculateBabyAge('2025-10-10', '2026-12-03');
    assert.equal(r.years, 1);
    assert.equal(r.months, 1);
    assert.equal(r.days, 23);
    assert.equal(r.totalMonths, 13);
  });

  it('newborn / one month / six / twelve / eighteen / twenty-four', () => {
    assert.deepEqual(
      {
        y: calculateBabyAge('2026-06-15', '2026-06-15').years,
        m: calculateBabyAge('2026-06-15', '2026-06-15').months,
        d: calculateBabyAge('2026-06-15', '2026-06-15').days,
      },
      { y: 0, m: 0, d: 0 }
    );
    const one = calculateBabyAge('2026-01-15', '2026-02-15');
    assert.equal(one.years, 0);
    assert.equal(one.months, 1);
    assert.equal(one.days, 0);

    const six = calculateBabyAge('2026-01-01', '2026-07-01');
    assert.equal(six.totalMonths, 6);

    const twelve = calculateBabyAge('2025-01-10', '2026-01-10');
    assert.equal(twelve.years, 1);
    assert.equal(twelve.months, 0);

    const eighteen = calculateBabyAge('2024-06-01', '2025-12-01');
    assert.equal(eighteen.totalMonths, 18);

    const twentyFour = calculateBabyAge('2024-01-15', '2026-01-15');
    assert.equal(twentyFour.years, 2);
    assert.equal(twentyFour.totalMonths, 24);
  });

  it('weeks and remaining days; 60 days → 8w 4d', () => {
    assert.equal(calculateCompletedWeeks(60), 8);
    assert.deepEqual(calculateWeeksAndDays(60), { weeks: 8, remainderDays: 4 });
    const r = calculateBabyAge('2026-08-04', '2026-10-03');
    assert.equal(r.totalDays, 60);
    assert.equal(r.totalWeeks, 8);
    assert.equal(r.weekRemainderDays, 4);
  });

  it('9 days example Oct 1 → Oct 10', () => {
    const r = calculateBabyAge('2026-10-01', '2026-10-10');
    assert.equal(r.totalDays, 9);
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 9);
  });

  it('Jan 31 monthly clamp to Feb end', () => {
    assert.equal(addCalendarMonthsClamped('2025-01-31', 1), '2025-02-28');
    assert.equal(addCalendarMonthsClamped('2024-01-31', 1), '2024-02-29');
    assert.equal(addCalendarMonthsClamped('2025-01-31', 2), '2025-03-31');
  });

  it('month calendar statuses through 12 months', () => {
    const cal = generateBabyMonthCalendar('2025-01-31', '2025-04-15', 12);
    assert.equal(cal[0]!.status, 'completed');
    assert.equal(cal[1]!.dateIso, '2025-02-28');
    assert.equal(cal[1]!.status, 'completed');
    assert.equal(cal[2]!.dateIso, '2025-03-31');
    assert.equal(cal[2]!.status, 'completed');
    assert.equal(cal[3]!.dateIso, '2025-04-30');
    assert.equal(cal[3]!.status, 'upcoming');
    assert.equal(cal.length, 13);
  });

  it('next birthday and month milestone', () => {
    const r = calculateBabyAge('2024-06-15', '2026-03-01');
    assert.equal(r.nextBirthdayIso, '2026-06-15');
    assert.ok(r.daysUntilNextBirthday > 0);
    assert.ok(r.nextMonthNumber >= r.totalMonths);
  });

  it('evaluate rejects future / empty; accepts fixture', () => {
    const bad = evaluateBabyAge(
      { ...createEmptyInput(), birthDate: '2099-01-01' },
      '2026-12-03'
    );
    assert.equal(bad.result, null);

    const blank = evaluateBabyAge(createBlankInput(), '2026-12-03');
    assert.equal(blank.result, null);

    const ok = evaluateBabyAge(createEmptyInput(), '2026-12-03');
    assert.ok(ok.result);
    assert.equal(ok.result.years, 1);
    assert.equal(ok.result.months, 1);
    assert.equal(ok.result.days, 23);
  });
});

const example = calculateBabyAge(
  WORKED_EXAMPLE.inputs.birthIso,
  WORKED_EXAMPLE.inputs.asOfIso,
);
assert.equal(example.years, WORKED_EXAMPLE.outputs.years);
assert.equal(example.months, WORKED_EXAMPLE.outputs.months);
assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
assert.equal(example.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
assert.equal(example.totalWeeks, WORKED_EXAMPLE.outputs.totalWeeks);
assert.equal(example.weekRemainderDays, WORKED_EXAMPLE.outputs.weekRemainderDays);
assert.equal(example.statusMessage, WORKED_EXAMPLE.outputs.statusMessage);

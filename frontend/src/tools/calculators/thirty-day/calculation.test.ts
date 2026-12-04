import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDateDifference,
  calculateThirtyDay,
  offsetMagnitudeDays,
} from './calculation';
import { createEmptyInput, DEFAULT_WORKING_DAYS } from './types';
import { evaluateThirtyDay } from './validation';

const workArgs = {
  workingDays: DEFAULT_WORKING_DAYS,
  excludeWeekends: true,
  excludeHolidays: false,
  holidays: [] as string[],
  customExcludedDates: [] as string[],
};

describe('thirty-day', () => {
  it('exclusive 30 from 2023-03-01', () => {
    const r = calculateThirtyDay({
      amount: 30,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2023-03-31');
    assert.equal(r.appliedDayOffset, 30);
    assert.equal(r.totalCalendarDays, 30);
    assert.equal(r.calculationMode, 'forward');
  });

  it('inclusive 30 from 2023-03-01', () => {
    const r = calculateThirtyDay({
      amount: 30,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeEndDate: true,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2023-03-30');
    assert.equal(r.appliedDayOffset, 29);
    assert.equal(r.totalCalendarDays, 30);
  });

  it('reverse exclusive: to 2023-03-31 → from 2023-03-01', () => {
    const r = calculateThirtyDay({
      amount: 30,
      unit: 'days',
      fromDate: '',
      toDate: '2023-03-31',
      includeEndDate: false,
      lastEdited: 'to',
      ...workArgs,
    });
    assert.equal(r.startDate, '2023-03-01');
    assert.equal(r.calculationMode, 'reverse');
  });

  it('date difference Mar 1–Mar 2 exclusive = 1, inclusive = 2', () => {
    const ex = calculateDateDifference({
      fromDate: '2023-03-01',
      toDate: '2023-03-02',
      includeEndDate: false,
      unit: 'days',
      amount: 1,
      ...workArgs,
    });
    assert.equal(ex.totalCalendarDays, 1);
    assert.equal(ex.calculationMode, 'date-difference');
    const inc = calculateDateDifference({
      fromDate: '2023-03-01',
      toDate: '2023-03-02',
      includeEndDate: true,
      unit: 'days',
      amount: 2,
      ...workArgs,
    });
    assert.equal(inc.totalCalendarDays, 2);
  });

  it('leap year: 2024-02-01 + 60 exclusive', () => {
    const r = calculateThirtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2024-02-01',
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2024-04-01');
  });

  it('weeks: 2 weeks exclusive = +14 days', () => {
    const r = calculateThirtyDay({
      amount: 2,
      unit: 'weeks',
      fromDate: '2026-01-01',
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2026-01-15');
  });

  it('months calendar add', () => {
    const r = calculateThirtyDay({
      amount: 1,
      unit: 'months',
      fromDate: '2026-01-31',
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2026-02-28');
  });

  it('working days Mon–Fri across a week span', () => {
    const r = calculateThirtyDay({
      amount: 7,
      unit: 'days',
      fromDate: '2026-01-05', // Monday
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    // exclusive [Mon..next Mon) = Mon–Sun → 5 working days
    assert.equal(r.endDate, '2026-01-12');
    assert.equal(r.workingDaysCount, 5);
  });

  it('offsetMagnitudeDays', () => {
    assert.equal(offsetMagnitudeDays(30, false), 30);
    assert.equal(offsetMagnitudeDays(30, true), 29);
  });

  it('rejects zero amount', () => {
    const input = createEmptyInput('2023-03-01');
    input.amount = '0';
    const { result, errors } = evaluateThirtyDay(input);
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('default evaluate exclusive 30', () => {
    const input = createEmptyInput('2023-03-01');
    const { result, errors } = evaluateThirtyDay(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2023-03-31');
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDateDifference,
  calculateOneEightyDay,
  offsetMagnitudeDays,
} from './calculation';
import { createEmptyInput, DEFAULT_WORKING_DAYS } from './types';
import { evaluateOneEightyDay } from './validation';
import { WORKED_EXAMPLE } from './worked-example';


const workArgs = {
  workingDays: DEFAULT_WORKING_DAYS,
  excludeWeekends: true,
  excludeHolidays: false,
  holidays: [] as string[],
  customExcludedDates: [] as string[],
};

describe('one-eighty-day', () => {
  it('exclusive 180 from 2023-03-01', () => {
    const r = calculateOneEightyDay({
      amount: 180,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeEndDate: false,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2023-08-28');
    assert.equal(r.appliedDayOffset, 180);
    assert.equal(r.totalCalendarDays, 180);
    assert.equal(r.calculationMode, 'forward');
  });

  it('inclusive 180 from 2023-03-01', () => {
    const r = calculateOneEightyDay({
      amount: 180,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeEndDate: true,
      lastEdited: 'from',
      ...workArgs,
    });
    assert.equal(r.endDate, '2023-08-27');
    assert.equal(r.appliedDayOffset, 179);
    assert.equal(r.totalCalendarDays, 180);
  });

  it('reverse exclusive: to 2023-08-28 → from 2023-03-01', () => {
    const r = calculateOneEightyDay({
      amount: 180,
      unit: 'days',
      fromDate: '',
      toDate: '2023-08-28',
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
    const r = calculateOneEightyDay({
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
    const r = calculateOneEightyDay({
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
    const r = calculateOneEightyDay({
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
    const r = calculateOneEightyDay({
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
    assert.equal(offsetMagnitudeDays(180, false), 180);
    assert.equal(offsetMagnitudeDays(180, true), 179);
  });

  it('rejects zero amount', () => {
    const input = createEmptyInput('2023-03-01');
    input.amount = '0';
    const { result, errors } = evaluateOneEightyDay(input);
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('default evaluate exclusive 180', () => {
    const input = createEmptyInput('2023-03-01');
    const { result, errors } = evaluateOneEightyDay(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2023-08-28');
  });
});

{
  const example = calculateOneEightyDay({
    amount: WORKED_EXAMPLE.inputs.amount,
    unit: WORKED_EXAMPLE.inputs.unit,
    fromDate: WORKED_EXAMPLE.inputs.fromDate,
    toDate: WORKED_EXAMPLE.inputs.toDate,
    includeEndDate: WORKED_EXAMPLE.inputs.includeEndDate,
    lastEdited: WORKED_EXAMPLE.inputs.lastEdited,
    workingDays: DEFAULT_WORKING_DAYS,
    excludeWeekends: WORKED_EXAMPLE.inputs.excludeWeekends,
    excludeHolidays: WORKED_EXAMPLE.inputs.excludeHolidays,
    holidays: [],
    customExcludedDates: [],
  });
  assert.equal(example.startDate, WORKED_EXAMPLE.outputs.startDate);
  assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
  assert.equal(example.resultDate, WORKED_EXAMPLE.outputs.resultDate);
  assert.equal(example.resultLong, WORKED_EXAMPLE.outputs.resultLong);
  assert.equal(example.appliedDayOffset, WORKED_EXAMPLE.outputs.appliedDayOffset);
  assert.equal(example.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
  assert.equal(example.calculationMode, WORKED_EXAMPLE.outputs.calculationMode);
  assert.equal(example.workingDaysCount, WORKED_EXAMPLE.outputs.workingDaysCount);
}

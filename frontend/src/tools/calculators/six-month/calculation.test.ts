import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addMonths,
  applyDuration,
  calculateSixMonth,
} from './calculation';
import { createEmptyInput, DEFAULT_WORKING_DAYS } from './types';
import { evaluateSixMonth, resolveMode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const workArgs = {
  workingDays: DEFAULT_WORKING_DAYS,
  excludeWeekends: true,
  excludeHolidays: false,
  holidays: [] as string[],
  customExcludedDates: [] as string[],
};

describe('six-month', () => {
  it('6 calendar months after 2025-06-26 → 2025-12-26', () => {
    const r = calculateSixMonth({
      amount: 6,
      unit: 'months',
      fromDate: '2025-06-26',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.endDate, '2025-12-26');
    assert.equal(r.calculationMode, 'forward');
  });

  it('6 calendar months before 2025-12-26 → 2025-06-26', () => {
    const r = calculateSixMonth({
      amount: 6,
      unit: 'months',
      fromDate: '',
      toDate: '2025-12-26',
      includeEndDate: false,
      mode: 'reverse',
      ...workArgs,
    });
    assert.equal(r.startDate, '2025-06-26');
  });

  it('Jan 31 + 1 month clamps to Feb 28/29', () => {
    assert.equal(addMonths('2025-01-31', 1), '2025-02-28');
    assert.equal(addMonths('2024-01-31', 1), '2024-02-29');
  });

  it('Aug 31 + 6 months clamps', () => {
    assert.equal(addMonths('2025-08-31', 6), '2026-02-28');
  });

  it('Feb 29 2024 + 6 months', () => {
    assert.equal(addMonths('2024-02-29', 6), '2024-08-29');
  });

  it('inclusive months shifts by one day', () => {
    const ex = applyDuration('2025-06-26', 6, 'months', false, 1);
    const inc = applyDuration('2025-06-26', 6, 'months', true, 1);
    assert.equal(ex.resultIso, '2025-12-26');
    assert.equal(inc.resultIso, '2025-12-25');
  });

  it('difference mode preserves both dates', () => {
    const r = calculateSixMonth({
      amount: 6,
      unit: 'months',
      fromDate: '2025-06-26',
      toDate: '2025-12-26',
      includeEndDate: false,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(r.startDate, '2025-06-26');
    assert.equal(r.endDate, '2025-12-26');
    assert.equal(r.matchesSelectedDuration, true);
    assert.equal(r.calendarMonths, 6);
  });

  it('not approximated as 180 days', () => {
    const r = calculateSixMonth({
      amount: 6,
      unit: 'months',
      fromDate: '2025-01-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.endDate, '2025-07-01');
    assert.notEqual(r.totalCalendarDays, 180);
  });

  it('resolveMode', () => {
    const empty = createEmptyInput();
    assert.equal(resolveMode(empty), 'empty');
    assert.equal(
      resolveMode({ ...empty, fromDate: '2025-06-26' }),
      'forward'
    );
    assert.equal(
      resolveMode({
        ...empty,
        fromDate: '2025-06-26',
        toDate: '2025-12-26',
        lastEdited: 'both',
      }),
      'difference'
    );
  });

  it('evaluate empty asks for a date', () => {
    const { result, errors } = evaluateSixMonth(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.form);
  });

  it('evaluate forward example', () => {
    const { result, errors } = evaluateSixMonth({
      ...createEmptyInput(),
      fromDate: '2025-06-26',
    });
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2025-12-26');
  });

  it('rejects zero amount', () => {
    const { result, errors } = evaluateSixMonth({
      ...createEmptyInput(),
      fromDate: '2025-06-26',
      amount: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = calculateSixMonth({
      amount: WORKED_EXAMPLE.inputs.amount,
      unit: WORKED_EXAMPLE.inputs.unit,
      fromDate: WORKED_EXAMPLE.inputs.fromDate,
      toDate: WORKED_EXAMPLE.inputs.toDate,
      includeEndDate: WORKED_EXAMPLE.inputs.includeEndDate,
      mode: WORKED_EXAMPLE.inputs.mode,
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
    assert.equal(example.resultHeadline, WORKED_EXAMPLE.outputs.resultHeadline);
    assert.equal(example.calculationMode, WORKED_EXAMPLE.outputs.calculationMode);
    assert.equal(example.calendarMonths, WORKED_EXAMPLE.outputs.calendarMonths);
    assert.equal(example.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
    assert.equal(example.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
    assert.equal(example.exclusiveDays, WORKED_EXAMPLE.outputs.exclusiveDays);
    assert.equal(example.inclusiveDays, WORKED_EXAMPLE.outputs.inclusiveDays);
    assert.equal(example.workingDaysCount, WORKED_EXAMPLE.outputs.workingDaysCount);
    assert.equal(example.weekendDays, WORKED_EXAMPLE.outputs.weekendDays);
    assert.equal(example.holidayDays, WORKED_EXAMPLE.outputs.holidayDays);
    assert.equal(
      example.customExcludedDays,
      WORKED_EXAMPLE.outputs.customExcludedDays,
    );
    assert.equal(
      example.matchesSelectedDuration,
      WORKED_EXAMPLE.outputs.matchesSelectedDuration,
    );
  });
});

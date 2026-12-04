import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addMonths,
  applyDuration,
  calculateSixMonth,
} from './calculation';
import { createEmptyInput, DEFAULT_WORKING_DAYS } from './types';
import { evaluateSixMonth, resolveMode } from './validation';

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
});

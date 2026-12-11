import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAddDays,
  signedDayOffset,
} from './calculation';
import { createEmptyInput, DEFAULT_WORKING_DAYS } from './types';
import { evaluateAddDays, resolveMode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const workArgs = {
  workingDays: DEFAULT_WORKING_DAYS,
  excludeWeekends: true,
  excludeHolidays: false,
  holidays: [] as string[],
  customExcludedDates: [] as string[],
};

describe('add-days', () => {
  it('Jan 1 2024 + 366 exclusive → Jan 1 2025', () => {
    const r = calculateAddDays({
      amount: 366,
      unit: 'days',
      fromDate: '2024-01-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.endDate, '2025-01-01');
    assert.equal(r.appliedDayOffset, 366);
  });

  it('Jan 1 2025 − 366 exclusive → Jan 1 2024', () => {
    const r = calculateAddDays({
      amount: -366,
      unit: 'days',
      fromDate: '2025-01-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.endDate, '2024-01-01');
    assert.equal(r.appliedDayOffset, -366);
  });

  it('zero duration leaves the date unchanged', () => {
    const r = calculateAddDays({
      amount: 0,
      unit: 'days',
      fromDate: '2025-07-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.endDate, '2025-07-01');
    assert.equal(r.appliedDayOffset, 0);
  });

  it('Jan 1–Jan 31 exclusive 30 / inclusive 31', () => {
    const ex = calculateAddDays({
      amount: 30,
      unit: 'days',
      fromDate: '2024-01-01',
      toDate: '2024-01-31',
      includeEndDate: false,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(ex.exclusiveDays, 30);
    assert.equal(ex.totalCalendarDays, 30);
    const inc = calculateAddDays({
      amount: 31,
      unit: 'days',
      fromDate: '2024-01-01',
      toDate: '2024-01-31',
      includeEndDate: true,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(inc.inclusiveDays, 31);
    assert.equal(inc.totalCalendarDays, 31);
  });

  it('June 1–Aug 31 exclusive 91 / inclusive 92', () => {
    const ex = calculateAddDays({
      amount: 91,
      unit: 'days',
      fromDate: '2024-06-01',
      toDate: '2024-08-31',
      includeEndDate: false,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(ex.exclusiveDays, 91);
    const inc = calculateAddDays({
      amount: 92,
      unit: 'days',
      fromDate: '2024-06-01',
      toDate: '2024-08-31',
      includeEndDate: true,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(inc.inclusiveDays, 92);
  });

  it('inclusive forward 366 from 2024-01-01', () => {
    const r = calculateAddDays({
      amount: 366,
      unit: 'days',
      fromDate: '2024-01-01',
      toDate: '',
      includeEndDate: true,
      mode: 'forward',
      ...workArgs,
    });
    assert.equal(r.appliedDayOffset, 365);
    assert.equal(r.endDate, '2024-12-31');
    assert.equal(r.totalCalendarDays, 366);
  });

  it('reverse exclusive: To 2025-01-01 amount 366 → From 2024-01-01', () => {
    const r = calculateAddDays({
      amount: 366,
      unit: 'days',
      fromDate: '',
      toDate: '2025-01-01',
      includeEndDate: false,
      mode: 'reverse',
      ...workArgs,
    });
    assert.equal(r.startDate, '2024-01-01');
  });

  it('signedDayOffset inclusive uses |N|-1', () => {
    assert.equal(signedDayOffset(0, true), 0);
    assert.equal(signedDayOffset(1, true), 0);
    assert.equal(signedDayOffset(30, true), 29);
    assert.equal(signedDayOffset(-30, true), -29);
    assert.equal(signedDayOffset(-30, false), -30);
  });

  it('difference preserves both dates', () => {
    const r = calculateAddDays({
      amount: 10,
      unit: 'days',
      fromDate: '2024-01-01',
      toDate: '2024-01-31',
      includeEndDate: false,
      mode: 'difference',
      ...workArgs,
    });
    assert.equal(r.startDate, '2024-01-01');
    assert.equal(r.endDate, '2024-01-31');
    assert.equal(r.matchesSelectedDuration, false);
  });

  it('resolveMode', () => {
    assert.equal(
      resolveMode({
        ...createEmptyInput(),
        fromDate: '',
        toDate: '',
      }),
      'empty'
    );
    assert.equal(
      resolveMode({
        ...createEmptyInput(),
        fromDate: '2024-01-01',
        lastEdited: 'from',
      }),
      'forward'
    );
    assert.equal(
      resolveMode({
        ...createEmptyInput(),
        toDate: '2024-01-01',
        lastEdited: 'to',
      }),
      'reverse'
    );
    assert.equal(
      resolveMode({
        ...createEmptyInput(),
        fromDate: '2024-01-01',
        toDate: '2024-02-01',
        lastEdited: 'both',
      }),
      'difference'
    );
  });

  it('evaluate empty asks for a date', () => {
    const { result, errors } = evaluateAddDays(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.form);
  });

  it('evaluate forward leap example', () => {
    const { result, errors } = evaluateAddDays({
      ...createEmptyInput(),
      amount: '366',
      fromDate: '2024-01-01',
      lastEdited: 'from',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.endDate, '2025-01-01');
  });

  it('allows zero and negative amounts', () => {
    const zero = evaluateAddDays({
      ...createEmptyInput(),
      amount: '0',
      fromDate: '2025-01-01',
      lastEdited: 'from',
    });
    assert.equal(zero.result?.endDate, '2025-01-01');
    const neg = evaluateAddDays({
      ...createEmptyInput(),
      amount: '-366',
      fromDate: '2025-01-01',
      lastEdited: 'from',
    });
    assert.equal(neg.result?.endDate, '2024-01-01');
  });

});

{
  const example = calculateAddDays({
    amount: WORKED_EXAMPLE.inputs.amount,
    unit: WORKED_EXAMPLE.inputs.unit,
    fromDate: WORKED_EXAMPLE.inputs.fromDate,
    toDate: '',
    includeEndDate: WORKED_EXAMPLE.inputs.includeEndDate,
    mode: WORKED_EXAMPLE.inputs.mode,
    ...workArgs,
  });
  assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
  assert.equal(example.resultDate, WORKED_EXAMPLE.outputs.resultDate);
  assert.equal(example.resultLong, WORKED_EXAMPLE.outputs.resultLong);
  assert.equal(example.appliedDayOffset, WORKED_EXAMPLE.outputs.appliedDayOffset);
  assert.equal(example.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
}

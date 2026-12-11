import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFortyFiveDay,
  offsetMagnitudeDays,
} from './calculation';
import { createEmptyInput, EXAMPLES } from './types';
import { evaluateFortyFiveDay, resolveMode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('forty-five-day', () => {
  it('exclusive 45 from 2024-12-20 → 2025-02-03', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '2024-12-20',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2025-02-03');
    assert.equal(r.appliedDayOffset, 45);
    assert.equal(r.totalCalendarDays, 45);
  });

  it('inclusive 45 from 2024-12-20 → 2025-02-02', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '2024-12-20',
      toDate: '',
      includeEndDate: true,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2025-02-02');
    assert.equal(r.appliedDayOffset, 44);
  });

  it('reverse exclusive: to 2025-08-01 → from 2025-06-17', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '',
      toDate: '2025-08-01',
      includeEndDate: false,
      mode: 'reverse',
    });
    assert.equal(r.startDate, '2025-06-17');
    assert.equal(r.calculationMode, 'reverse');
  });

  it('examples match exclusive fixtures', () => {
    assert.equal(EXAMPLES[0].expectedTo, '2025-02-03');
    assert.equal(EXAMPLES[1].expectedFrom, '2025-06-17');
  });

  it('difference mode preserves both dates', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '2024-12-20',
      toDate: '2025-02-03',
      includeEndDate: false,
      mode: 'difference',
    });
    assert.equal(r.startDate, '2024-12-20');
    assert.equal(r.endDate, '2025-02-03');
    assert.equal(r.totalCalendarDays, 45);
    assert.equal(r.matchesSelectedDuration, true);
    assert.equal(r.calculationMode, 'difference');
  });

  it('difference mismatch when span ≠ amount', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '2024-12-20',
      toDate: '2025-02-04',
      includeEndDate: false,
      mode: 'difference',
    });
    assert.equal(r.matchesSelectedDuration, false);
    assert.equal(r.totalCalendarDays, 46);
  });

  it('leap year: 2024-02-01 + 45 exclusive', () => {
    const r = calculateFortyFiveDay({
      amount: 45,
      unit: 'days',
      fromDate: '2024-02-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2024-03-17');
  });

  it('resolveMode', () => {
    const empty = createEmptyInput();
    assert.equal(resolveMode(empty), 'empty');
    assert.equal(
      resolveMode({ ...empty, fromDate: '2024-12-20' }),
      'forward'
    );
    assert.equal(
      resolveMode({ ...empty, toDate: '2025-08-01', lastEdited: 'to' }),
      'reverse'
    );
    assert.equal(
      resolveMode({
        ...empty,
        fromDate: '2024-12-20',
        toDate: '2025-02-03',
        lastEdited: 'from',
      }),
      'forward'
    );
    assert.equal(
      resolveMode({
        ...empty,
        fromDate: '2024-12-20',
        toDate: '2025-02-03',
        lastEdited: 'both',
      }),
      'difference'
    );
  });

  it('evaluate empty asks for a date', () => {
    const { result, errors } = evaluateFortyFiveDay(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.form);
  });

  it('evaluate example forward', () => {
    const input = {
      ...createEmptyInput(),
      fromDate: '2024-12-20',
      lastEdited: 'from' as const,
    };
    const { result, errors } = evaluateFortyFiveDay(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2025-02-03');
  });

  it('offsetMagnitudeDays', () => {
    assert.equal(offsetMagnitudeDays(45, false), 45);
    assert.equal(offsetMagnitudeDays(45, true), 44);
  });

  it('rejects zero amount', () => {
    const input = { ...createEmptyInput(), fromDate: '2024-12-20', amount: '0' };
    const { result, errors } = evaluateFortyFiveDay(input);
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('worked example matches engine', () => {
    const example = calculateFortyFiveDay({
      amount: WORKED_EXAMPLE.inputs.amount,
      unit: WORKED_EXAMPLE.inputs.unit,
      fromDate: WORKED_EXAMPLE.inputs.fromDate,
      toDate: WORKED_EXAMPLE.inputs.toDate,
      includeEndDate: WORKED_EXAMPLE.inputs.includeEndDate,
      mode: WORKED_EXAMPLE.inputs.mode,
    });
    assert.equal(example.startDate, WORKED_EXAMPLE.outputs.startDate);
    assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
    assert.equal(example.resultDate, WORKED_EXAMPLE.outputs.resultDate);
    assert.equal(example.resultLong, WORKED_EXAMPLE.outputs.resultLong);
    assert.equal(example.resultHeadline, WORKED_EXAMPLE.outputs.resultHeadline);
    assert.equal(example.appliedDayOffset, WORKED_EXAMPLE.outputs.appliedDayOffset);
    assert.equal(example.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
  });
});

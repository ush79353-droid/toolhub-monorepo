import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSixtyDay,
  offsetMagnitudeDays,
} from './calculation';
import { createEmptyInput, EXAMPLES } from './types';
import { evaluateSixtyDay, resolveMode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sixty-day', () => {
  it('exclusive 60 from 2025-07-01 → 2025-08-30', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2025-07-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2025-08-30');
    assert.equal(r.appliedDayOffset, 60);
    assert.equal(r.totalCalendarDays, 60);
  });

  it('inclusive 60 from 2025-07-01 → 2025-08-29', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2025-07-01',
      toDate: '',
      includeEndDate: true,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2025-08-29');
    assert.equal(r.appliedDayOffset, 59);
  });

  it('reverse exclusive: to 2025-08-30 → from 2025-07-01', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '',
      toDate: '2025-08-30',
      includeEndDate: false,
      mode: 'reverse',
    });
    assert.equal(r.startDate, '2025-07-01');
    assert.equal(r.calculationMode, 'reverse');
  });

  it('examples match exclusive fixtures', () => {
    assert.equal(EXAMPLES[0].expectedTo, '2025-08-30');
    assert.equal(EXAMPLES[1].expectedFrom, '2025-07-01');
  });

  it('difference mode preserves both dates', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2025-07-01',
      toDate: '2025-08-30',
      includeEndDate: false,
      mode: 'difference',
    });
    assert.equal(r.startDate, '2025-07-01');
    assert.equal(r.endDate, '2025-08-30');
    assert.equal(r.totalCalendarDays, 60);
    assert.equal(r.matchesSelectedDuration, true);
    assert.equal(r.calculationMode, 'difference');
  });

  it('difference mismatch when span ≠ amount', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2025-07-01',
      toDate: '2025-08-31',
      includeEndDate: false,
      mode: 'difference',
    });
    assert.equal(r.matchesSelectedDuration, false);
    assert.equal(r.totalCalendarDays, 61);
  });

  it('leap year: 2024-02-01 + 60 exclusive', () => {
    const r = calculateSixtyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2024-02-01',
      toDate: '',
      includeEndDate: false,
      mode: 'forward',
    });
    assert.equal(r.endDate, '2024-04-01');
  });

  it('resolveMode', () => {
    const empty = createEmptyInput();
    assert.equal(resolveMode(empty), 'empty');
    assert.equal(
      resolveMode({ ...empty, fromDate: '2025-07-01' }),
      'forward'
    );
    assert.equal(
      resolveMode({ ...empty, toDate: '2025-08-30', lastEdited: 'to' }),
      'reverse'
    );
    assert.equal(
      resolveMode({
        ...empty,
        fromDate: '2025-07-01',
        toDate: '2025-08-30',
        lastEdited: 'from',
      }),
      'forward'
    );
    assert.equal(
      resolveMode({
        ...empty,
        fromDate: '2025-07-01',
        toDate: '2025-08-30',
        lastEdited: 'both',
      }),
      'difference'
    );
  });

  it('evaluate empty asks for a date', () => {
    const { result, errors } = evaluateSixtyDay(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.form);
  });

  it('evaluate example forward', () => {
    const input = {
      ...createEmptyInput(),
      fromDate: '2025-07-01',
      lastEdited: 'from' as const,
    };
    const { result, errors } = evaluateSixtyDay(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2025-08-30');
  });

  it('offsetMagnitudeDays', () => {
    assert.equal(offsetMagnitudeDays(60, false), 60);
    assert.equal(offsetMagnitudeDays(60, true), 59);
  });

  it('rejects zero amount', () => {
    const input = { ...createEmptyInput(), fromDate: '2025-07-01', amount: '0' };
    const { result, errors } = evaluateSixtyDay(input);
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = calculateSixtyDay(WORKED_EXAMPLE.inputs);
    assert.equal(example.startDate, WORKED_EXAMPLE.outputs.startDate);
    assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
    assert.equal(example.resultDate, WORKED_EXAMPLE.outputs.resultDate);
    assert.equal(example.resultLong, WORKED_EXAMPLE.outputs.resultLong);
    assert.equal(example.resultHeadline, WORKED_EXAMPLE.outputs.resultHeadline);
    assert.equal(example.calculationMode, WORKED_EXAMPLE.outputs.calculationMode);
    assert.equal(example.appliedDayOffset, WORKED_EXAMPLE.outputs.appliedDayOffset);
    assert.equal(example.exclusiveDays, WORKED_EXAMPLE.outputs.exclusiveDays);
    assert.equal(example.inclusiveDays, WORKED_EXAMPLE.outputs.inclusiveDays);
    assert.equal(example.totalCalendarDays, WORKED_EXAMPLE.outputs.totalCalendarDays);
    assert.equal(
      example.matchesSelectedDuration,
      WORKED_EXAMPLE.outputs.matchesSelectedDuration,
    );
  });
});

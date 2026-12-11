import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateOneTwentyDay,
  offsetMagnitudeDays,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateOneTwentyDay } from './validation';
import { WORKED_EXAMPLE } from './worked-example';


describe('one-twenty-day', () => {
  it('exclusive 120 from 2023-03-01 → 2023-06-29', () => {
    const r = calculateOneTwentyDay({
      amount: 120,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeStartDate: false,
      lastEdited: 'from',
    });
    assert.equal(r.endDate, '2023-06-29');
    assert.equal(r.appliedDayOffset, 120);
  });

  it('inclusive 120 from 2023-03-01 → 2023-06-28', () => {
    const r = calculateOneTwentyDay({
      amount: 120,
      unit: 'days',
      fromDate: '2023-03-01',
      toDate: '',
      includeStartDate: true,
      lastEdited: 'from',
    });
    assert.equal(r.endDate, '2023-06-28');
    assert.equal(r.appliedDayOffset, 119);
  });

  it('reverse exclusive: to 2023-06-29 → from 2023-03-01', () => {
    const r = calculateOneTwentyDay({
      amount: 120,
      unit: 'days',
      fromDate: '',
      toDate: '2023-06-29',
      includeStartDate: false,
      lastEdited: 'to',
    });
    assert.equal(r.startDate, '2023-03-01');
    assert.equal(r.calculationDirection, 'reverse');
  });

  it('leap year: 2024-02-01 + 60 exclusive', () => {
    const r = calculateOneTwentyDay({
      amount: 60,
      unit: 'days',
      fromDate: '2024-02-01',
      toDate: '',
      includeStartDate: false,
      lastEdited: 'from',
    });
    assert.equal(r.endDate, '2024-04-01');
  });

  it('weeks: 2 weeks exclusive = +14 days', () => {
    const r = calculateOneTwentyDay({
      amount: 2,
      unit: 'weeks',
      fromDate: '2026-01-01',
      toDate: '',
      includeStartDate: false,
      lastEdited: 'from',
    });
    assert.equal(r.endDate, '2026-01-15');
  });

  it('months calendar add', () => {
    const r = calculateOneTwentyDay({
      amount: 1,
      unit: 'months',
      fromDate: '2026-01-31',
      toDate: '',
      includeStartDate: false,
      lastEdited: 'from',
    });
    // Jan 31 + 1 month clamped → Feb 28 2026
    assert.equal(r.endDate, '2026-02-28');
  });

  it('offsetMagnitudeDays', () => {
    assert.equal(offsetMagnitudeDays(120, false), 120);
    assert.equal(offsetMagnitudeDays(120, true), 119);
  });

  it('rejects zero amount', () => {
    const input = createEmptyInput('2023-03-01');
    input.amount = '0';
    const { result, errors } = evaluateOneTwentyDay(input);
    assert.equal(result, null);
    assert.ok(errors.amount);
  });

  it('default evaluate exclusive 120', () => {
    const input = createEmptyInput('2023-03-01');
    const { result, errors } = evaluateOneTwentyDay(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.endDate, '2023-06-29');
  });
});

{
  const example = calculateOneTwentyDay({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.startDate, WORKED_EXAMPLE.outputs.startDate);
  assert.equal(example.endDate, WORKED_EXAMPLE.outputs.endDate);
  assert.equal(example.resultDate, WORKED_EXAMPLE.outputs.resultDate);
  assert.equal(example.resultLong, WORKED_EXAMPLE.outputs.resultLong);
  assert.equal(example.appliedDayOffset, WORKED_EXAMPLE.outputs.appliedDayOffset);
  assert.equal(
    example.calculationDirection,
    WORKED_EXAMPLE.outputs.calculationDirection,
  );
  assert.equal(
    example.calendarDaysBetweenExclusive,
    WORKED_EXAMPLE.outputs.calendarDaysBetweenExclusive,
  );
}

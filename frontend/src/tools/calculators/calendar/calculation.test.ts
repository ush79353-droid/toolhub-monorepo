import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  calculateCalendar,
  calculateCalendarDate,
  subtractDays,
  subtractMonths,
  subtractYears,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCalendar } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calendar', () => {
  it('add years and Feb 29 clamp', () => {
    assert.equal(addYears('2026-03-15', 2), '2028-03-15');
    assert.equal(addYears('2024-02-29', 1), '2025-02-28');
    assert.equal(subtractYears('2025-02-28', 1), '2024-02-28');
  });

  it('add months with month-end clamp', () => {
    assert.equal(addMonths('2026-01-15', 3), '2026-04-15');
    assert.equal(addMonths('2026-01-31', 1), '2026-02-28');
    assert.equal(addMonths('2024-01-31', 1), '2024-02-29');
    assert.equal(addMonths('2025-03-31', 1), '2025-04-30');
    assert.equal(addMonths('2025-12-15', 1), '2026-01-15');
    assert.equal(subtractMonths('2026-04-15', 3), '2026-01-15');
  });

  it('weeks and days', () => {
    assert.equal(addWeeks('2026-01-10', 2), '2026-01-24');
    assert.equal(addDays('2026-01-10', 5), '2026-01-15');
    assert.equal(addDays('2026-01-10', 365), '2027-01-10');
    assert.equal(subtractDays('2026-01-15', 5), '2026-01-10');
  });

  it('combined add years→months→weeks→days', () => {
    // Jan 10 2026 + 1y + 2m + 3w + 5d
    // → 2027-01-10 → 2027-03-10 → +21d → 2027-03-31 → +5 → 2027-04-05
    assert.equal(
      calculateCalendarDate('2026-01-10', 'add', 1, 2, 3, 5),
      '2027-04-05'
    );
    const r = calculateCalendar('2026-01-10', 'add', 1, 2, 3, 5);
    assert.equal(r.endDateIso, '2027-04-05');
    assert.ok(r.totalDays > 0);
    assert.match(r.formattedDate, /2027/);
  });

  it('subtract combined and zero offsets', () => {
    const zero = calculateCalendar('2026-06-15', 'add', 0, 0, 0, 0);
    assert.equal(zero.endDateIso, '2026-06-15');
    assert.equal(zero.totalDays, 0);

    assert.equal(
      calculateCalendarDate('2027-04-05', 'subtract', 1, 2, 3, 5),
      '2026-01-10'
    );
  });

  it('validation rejects empty, negative, decimal; accepts fixture', () => {
    const blank = evaluateCalendar(createBlankInput('2026-12-03'));
    assert.equal(blank.result, null);
    assert.ok(blank.errors.startDate);

    const neg = evaluateCalendar({
      ...createEmptyInput('2026-12-03'),
      years: '-1',
    });
    assert.equal(neg.result, null);

    const decimal = evaluateCalendar({
      ...createEmptyInput('2026-12-03'),
      days: '1.5',
    });
    assert.equal(decimal.result, null);

    const ok = evaluateCalendar({
      ...createEmptyInput('2026-01-10'),
      years: '1',
      months: '2',
      weeks: '3',
      days: '5',
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.endDateIso, '2027-04-05');
  });
});

{
  const we = WORKED_EXAMPLE;
  const actual = calculateCalendar(
    we.inputs.startIso,
    we.inputs.operation,
    we.inputs.years,
    we.inputs.months,
    we.inputs.weeks,
    we.inputs.days
  );
  assert.equal(actual.endDateIso, we.outputs.endDateIso);
  assert.equal(actual.totalDays, we.outputs.totalDays);
  assert.equal(actual.totalWeeks, we.outputs.totalWeeks);
  assert.equal(actual.weekRemainderDays, we.outputs.weekRemainderDays);
  assert.equal(actual.dayOfWeek, we.outputs.dayOfWeek);
  assert.equal(actual.formattedDate, we.outputs.formattedDate);
}

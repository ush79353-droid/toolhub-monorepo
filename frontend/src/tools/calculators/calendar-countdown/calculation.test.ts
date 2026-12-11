import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCalendarCountdown,
  getCalendarDayDifference,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCalendarCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calendar-countdown', () => {
  it('one-day difference', () => {
    assert.equal(getCalendarDayDifference('2026-01-01', '2026-01-02').totalDays, 1);
  });

  it('seven-day difference', () => {
    assert.equal(getCalendarDayDifference('2026-01-01', '2026-01-08').totalDays, 7);
  });

  it('fixture Sep 3 2025 → Sep 7 2026 = 369', () => {
    const r = calculateCalendarCountdown('2025-09-03', '2026-09-07');
    assert.equal(r.totalDays, 369);
    assert.equal(r.direction, 'forward');
  });

  it('same-day → 0', () => {
    const r = getCalendarDayDifference('2026-06-15', '2026-06-15');
    assert.equal(r.totalDays, 0);
    assert.equal(r.direction, 'same-day');
  });

  it('reverse dates keep absolute count', () => {
    const a = getCalendarDayDifference('2026-01-10', '2026-01-01');
    assert.equal(a.totalDays, 9);
    assert.equal(a.direction, 'backward');
  });

  it('leap-year Feb 28 → Mar 1 leap = 2', () => {
    assert.equal(getCalendarDayDifference('2024-02-28', '2024-03-01').totalDays, 2);
  });

  it('Feb 28 → Mar 1 non-leap = 1', () => {
    assert.equal(getCalendarDayDifference('2025-02-28', '2025-03-01').totalDays, 1);
  });

  it('Feb 29 → Mar 1', () => {
    assert.equal(getCalendarDayDifference('2024-02-29', '2024-03-01').totalDays, 1);
  });

  it('Dec → Jan year boundary', () => {
    assert.equal(getCalendarDayDifference('2025-12-31', '2026-01-01').totalDays, 1);
  });

  it('April 1 → Halloween Oct 31 = 213', () => {
    assert.equal(getCalendarDayDifference('2025-04-01', '2025-10-31').totalDays, 213);
  });

  it('one year non-leap', () => {
    assert.equal(getCalendarDayDifference('2025-01-01', '2026-01-01').totalDays, 365);
  });

  it('one year spanning leap day', () => {
    assert.equal(getCalendarDayDifference('2024-01-01', '2025-01-01').totalDays, 366);
  });

  it('evaluate empty to', () => {
    const { result, errors } = evaluateCalendarCountdown(
      createEmptyInput('2026-01-01')
    );
    assert.equal(result, null);
    assert.ok(errors.toDate);
  });

  it('evaluate blank', () => {
    const { errors } = evaluateCalendarCountdown(createBlankInput());
    assert.ok(errors.fromDate);
    assert.ok(errors.toDate);
  });

  it('evaluate valid', () => {
    const { result, errors } = evaluateCalendarCountdown({
      fromDate: '2025-09-03',
      toDate: '2026-09-07',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.totalDays, 369);
  });
});

{
  const we = WORKED_EXAMPLE;
  const actual = calculateCalendarCountdown(we.inputs.fromIso, we.inputs.toIso);
  assert.equal(actual.totalDays, we.outputs.totalDays);
  assert.equal(actual.direction, we.outputs.direction);
  assert.equal(actual.primaryLabel, we.outputs.primaryLabel);
  assert.equal(actual.directionLabel, we.outputs.directionLabel);
}

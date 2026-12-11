import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHourCountdown,
  formatHoursLabel,
  parseLocalDateTime,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHourCountdown } from './validation';

function ms(iso: string): number {
  const v = parseLocalDateTime(iso);
  assert.ok(v != null, `parse ${iso}`);
  return v!;
}

describe('hour-countdown-calculator', () => {
  it('same day 9 AM → 4 PM = 7 hours', () => {
    const r = calculateHourCountdown(
      ms('2026-08-08T09:00:00'),
      ms('2026-08-08T16:00:00')
    );
    assert.equal(r.totalHours, 7);
    assert.equal(r.days, 0);
    assert.equal(r.hours, 7);
    assert.equal(r.formattedHours, '7 hours');
  });

  it('Aug 8 9 AM → Aug 9 4 PM = 31 hours', () => {
    const r = calculateHourCountdown(
      ms('2026-08-08T09:00:00'),
      ms('2026-08-09T16:00:00')
    );
    assert.equal(r.totalHours, 31);
    assert.equal(r.days, 1);
    assert.equal(r.hours, 7);
    assert.equal(r.formattedBreakdown, '1 day, 7 hours');
    assert.equal(r.totalMinutes, 1860);
    assert.equal(r.totalSeconds, 111600);
  });

  it('multiple days 72 hours', () => {
    const r = calculateHourCountdown(
      ms('2026-08-01T08:00:00'),
      ms('2026-08-04T08:00:00')
    );
    assert.equal(r.totalHours, 72);
    assert.equal(r.days, 3);
    assert.equal(r.hours, 0);
  });

  it('fractional hours 9:15 → 11:45 = 2.5', () => {
    const r = calculateHourCountdown(
      ms('2026-08-08T09:15:00'),
      ms('2026-08-08T11:45:00')
    );
    assert.equal(r.totalHours, 2.5);
    assert.equal(formatHoursLabel(2.5), '2.5 hours');
  });

  it('seconds yield fractional hours', () => {
    const r = calculateHourCountdown(
      ms('2026-08-08T09:00:00'),
      ms('2026-08-08T10:30:30')
    );
    assert.ok(Math.abs(r.totalHours - 1.508333333333) < 1e-9);
  });

  it('same timestamp = 0 hours', () => {
    const r = calculateHourCountdown(
      ms('2026-08-08T09:00:00'),
      ms('2026-08-08T09:00:00')
    );
    assert.equal(r.totalHours, 0);
    assert.ok(r.isZero);
    assert.equal(r.formattedHours, '0 hours');
  });

  it('end before start → validation error, no result', () => {
    const { errors, result } = evaluateHourCountdown({
      fromIsoLocal: '2026-08-09T16:00:00',
      toIsoLocal: '2026-08-08T09:00:00',
    });
    assert.ok(errors.toIsoLocal);
    assert.equal(result, null);
  });

  it('empty inputs → no result', () => {
    const { result, errors } = evaluateHourCountdown({
      fromIsoLocal: '',
      toIsoLocal: '',
    });
    assert.equal(result, null);
    assert.deepEqual(errors, {});
  });

  it('month / year boundary', () => {
    const r = calculateHourCountdown(
      ms('2025-12-31T23:00:00'),
      ms('2026-01-01T01:00:00')
    );
    assert.equal(r.totalHours, 2);
  });

  it('leap-day span', () => {
    const r = calculateHourCountdown(
      ms('2024-02-28T12:00:00'),
      ms('2024-03-01T12:00:00')
    );
    assert.equal(r.totalHours, 48);
  });

  it('evaluate fixture through validation', () => {
    const { result, errors } = evaluateHourCountdown({
      fromIsoLocal: '2026-08-08T09:00:00',
      toIsoLocal: '2026-08-09T16:00:00',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.totalHours, 31);
  });

  it('createEmptyInput leaves To blank', () => {
    const input = createEmptyInput(new Date(2026, 7, 8, 9, 0, 0));
    assert.ok(input.fromIsoLocal.startsWith('2026-08-08T09:00'));
    assert.equal(input.toIsoLocal, '');
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateHourCountdown(
    ms(WORKED_EXAMPLE.inputs.fromIsoLocal),
    ms(WORKED_EXAMPLE.inputs.toIsoLocal),
  );
  assert.equal(example.totalMilliseconds, WORKED_EXAMPLE.outputs.totalMilliseconds);
  assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(example.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
  assert.equal(example.totalHours, WORKED_EXAMPLE.outputs.totalHours);
  assert.ok(Math.abs(example.totalDays - WORKED_EXAMPLE.outputs.totalDays) < 1e-6);
  assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(example.isZero, WORKED_EXAMPLE.outputs.isZero);
  assert.equal(example.isValid, WORKED_EXAMPLE.outputs.isValid);
  assert.equal(example.formattedHours, WORKED_EXAMPLE.outputs.formattedHours);
  assert.equal(example.formattedBreakdown, WORKED_EXAMPLE.outputs.formattedBreakdown);
  assert.equal(example.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
  assert.equal(example.toLabel, WORKED_EXAMPLE.outputs.toLabel);
}

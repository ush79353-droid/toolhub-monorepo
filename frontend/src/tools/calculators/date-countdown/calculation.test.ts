import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDateDifference,
  parseLocalDateTime,
  toDateOnlyIso,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDateCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function ms(iso: string): number {
  const v = parseLocalDateTime(iso);
  assert.ok(v != null, iso);
  return v!;
}

describe('date-countdown', () => {
  it('one day / one hour / mixed', () => {
    const day = calculateDateDifference(
      ms('2026-01-01T00:00:00'),
      ms('2026-01-02T00:00:00')
    );
    assert.equal(day.days, 1);
    assert.equal(day.isPast, false);

    const hour = calculateDateDifference(
      ms('2026-01-01T00:00:00'),
      ms('2026-01-01T01:00:00')
    );
    assert.equal(hour.hours, 1);

    const mixed = calculateDateDifference(
      ms('2026-09-01T10:00:00'),
      ms('2026-09-03T12:30:00')
    );
    assert.equal(mixed.days, 2);
    assert.equal(mixed.hours, 2);
    assert.equal(mixed.minutes, 30);
  });

  it('Jul 31 → Aug 31 calendar month', () => {
    const r = calculateDateDifference(
      ms('2026-07-31T12:00:00'),
      ms('2026-08-31T12:00:00')
    );
    assert.equal(r.years, 0);
    assert.equal(r.months, 1);
    assert.equal(r.calendarDays, 0);
    assert.equal(r.days, 31);
  });

  it('overnight 2pm → next 10:45am', () => {
    const r = calculateDateDifference(
      ms('2026-06-01T14:00:00'),
      ms('2026-06-02T10:45:00')
    );
    assert.equal(r.days, 0);
    assert.equal(r.hours, 20);
    assert.equal(r.minutes, 45);
    assert.equal(r.totalSeconds, 74700);
  });

  it('leap day span and year boundary', () => {
    const leap = calculateDateDifference(
      ms('2024-02-28T00:00:00'),
      ms('2024-03-01T00:00:00')
    );
    assert.equal(leap.days, 2);

    const year = calculateDateDifference(
      ms('2025-12-31T23:00:00'),
      ms('2026-01-01T01:00:00')
    );
    assert.equal(year.hours, 2);
  });

  it('past target shows elapsed', () => {
    const r = calculateDateDifference(
      ms('2026-09-03T12:30:00'),
      ms('2026-09-01T10:00:00')
    );
    assert.equal(r.isPast, true);
    assert.equal(r.days, 2);
    assert.equal(r.hours, 2);
    assert.equal(r.minutes, 30);
  });

  it('identical → zero', () => {
    const r = calculateDateDifference(
      ms('2026-06-15T08:00:00'),
      ms('2026-06-15T08:00:00')
    );
    assert.equal(r.isZero, true);
    assert.equal(r.totalSeconds, 0);
  });

  it('evaluate blank / empty', () => {
    assert.equal(evaluateDateCountdown(createBlankInput()).result, null);
    const empty = evaluateDateCountdown(createEmptyInput(new Date(2026, 0, 1)));
    assert.ok(empty.errors.toIsoLocal);
  });

  it('toDateOnlyIso local', () => {
    assert.equal(toDateOnlyIso(ms('2026-07-31T15:30:00')), '2026-07-31');
  });

  it('reject invalid date', () => {
    assert.equal(parseLocalDateTime('2026-02-30T10:00:00'), null);
  });

  it('worked example', () => {
    const worked = calculateDateDifference(
      ms(WORKED_EXAMPLE.inputs.fromIsoLocal),
      ms(WORKED_EXAMPLE.inputs.toIsoLocal),
    );
    assert.equal(
      worked.totalMilliseconds,
      WORKED_EXAMPLE.outputs.totalMilliseconds,
    );
    assert.ok(
      Math.abs(worked.totalSeconds - WORKED_EXAMPLE.outputs.totalSeconds) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.totalMinutes - WORKED_EXAMPLE.outputs.totalMinutes) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.totalDays - WORKED_EXAMPLE.outputs.totalDays) < 1e-6,
    );
    assert.equal(worked.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(worked.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(worked.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(
      worked.formattedResult,
      WORKED_EXAMPLE.outputs.formattedResult,
    );
  });
});

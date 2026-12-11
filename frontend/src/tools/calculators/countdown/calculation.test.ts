import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCountdown,
  getCountdownComponents,
  parseLocalDateTime,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function ms(isoLocal: string): number {
  const v = parseLocalDateTime(isoLocal);
  assert.ok(v != null, isoLocal);
  return v!;
}

describe('countdown', () => {
  it('worked example Sep 1 10:00 → Sep 3 12:30', () => {
    const r = calculateCountdown(
      ms('2026-09-01T10:00:00'),
      ms('2026-09-03T12:30:00')
    );
    assert.equal(r.days, 2);
    assert.equal(r.hours, 2);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
    assert.equal(r.totalHours, 50.5);
    assert.equal(r.totalMinutes, 3030);
    assert.equal(r.totalSeconds, 181800);
  });

  it('unit differences', () => {
    assert.equal(
      calculateCountdown(ms('2026-01-01T00:00:00'), ms('2026-01-02T00:00:00'))
        .days,
      1
    );
    assert.equal(
      calculateCountdown(ms('2026-01-01T00:00:00'), ms('2026-01-01T01:00:00'))
        .hours,
      1
    );
    assert.equal(
      calculateCountdown(ms('2026-01-01T00:00:00'), ms('2026-01-01T00:01:00'))
        .minutes,
      1
    );
    assert.equal(
      calculateCountdown(ms('2026-01-01T00:00:00'), ms('2026-01-01T00:00:01'))
        .seconds,
      1
    );
  });

  it('leap day and year boundary', () => {
    const leap = calculateCountdown(
      ms('2024-02-28T12:00:00'),
      ms('2024-03-01T12:00:00')
    );
    assert.equal(leap.days, 2);
    const year = calculateCountdown(
      ms('2025-12-31T23:00:00'),
      ms('2026-01-01T01:00:00')
    );
    assert.equal(year.hours, 2);
  });

  it('equal timestamps → zero', () => {
    const r = calculateCountdown(
      ms('2026-06-15T08:00:00'),
      ms('2026-06-15T08:00:00')
    );
    assert.equal(r.isZero, true);
    assert.deepEqual(getCountdownComponents(0), {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });

  it('rejects invalid and past target', () => {
    assert.equal(parseLocalDateTime('2026-02-30T10:00:00'), null);
    const past = evaluateCountdown({
      fromIsoLocal: '2026-09-03T12:30:00',
      toIsoLocal: '2026-09-01T10:00:00',
    });
    assert.ok(past.errors.toIsoLocal);
    assert.equal(past.result, null);
  });

  it('evaluate blank / empty from now', () => {
    const blank = evaluateCountdown(createBlankInput());
    assert.equal(blank.result, null);

    const empty = evaluateCountdown(createEmptyInput(new Date(2026, 0, 1)));
    assert.ok(empty.errors.toIsoLocal);
  });

  it('evaluate happy path', () => {
    const { result, errors } = evaluateCountdown({
      fromIsoLocal: '2026-09-01T10:00:00',
      toIsoLocal: '2026-09-03T12:30:00',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.days, 2);
    assert.equal(result?.hours, 2);
    assert.equal(result?.minutes, 30);
  });

  it('worked example locked outputs', () => {
    const r = calculateCountdown(
      ms(WORKED_EXAMPLE.inputs.fromIsoLocal),
      ms(WORKED_EXAMPLE.inputs.toIsoLocal)
    );
    assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.ok(Math.abs(r.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6);
    assert.equal(r.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(r.totalMilliseconds, WORKED_EXAMPLE.outputs.totalMilliseconds);
    assert.equal(r.formattedCountdown, WORKED_EXAMPLE.outputs.formattedCountdown);
  });
});

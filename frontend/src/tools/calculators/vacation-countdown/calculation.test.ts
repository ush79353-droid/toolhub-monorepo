import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateVacationCountdown,
  getTotalDays,
  getTotalHours,
  parseLocalDateTime,
  validateDateTimeRange,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateVacationCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function ms(
  y: number,
  mo: number,
  d: number,
  h = 0,
  mi = 0,
  s = 0
): number {
  return new Date(y, mo - 1, d, h, mi, s).getTime();
}

describe('vacation-countdown', () => {
  it('basic D/H/M/S breakdown', () => {
    const mixed = calculateVacationCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 3, 12, 30, 0)
    );
    assert.equal(mixed.days, 2);
    assert.equal(mixed.hours, 2);
    assert.equal(mixed.minutes, 30);
    assert.equal(mixed.seconds, 0);
    assert.equal(mixed.totalHours, 50.5);
    assert.equal(mixed.isPast, false);
    assert.match(mixed.statusLabel, /vacation starts/i);
  });

  it('same-day hour and minute boundaries', () => {
    const hour = calculateVacationCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 11, 0, 0)
    );
    assert.equal(hour.hours, 1);

    const half = calculateVacationCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 30, 15)
    );
    assert.equal(half.minutes, 30);
    assert.equal(half.seconds, 15);
  });

  it('year / leap / Easter 2024 example (62 days)', () => {
    const leap = calculateVacationCountdown(
      ms(2024, 2, 28, 0, 0, 0),
      ms(2024, 3, 1, 0, 0, 0)
    );
    assert.equal(leap.days, 2);

    const easterToSummer = calculateVacationCountdown(
      ms(2024, 3, 31, 0, 0, 0),
      ms(2024, 6, 1, 0, 0, 0)
    );
    assert.equal(easterToSummer.days, 62);
    assert.equal(getTotalDays(ms(2024, 3, 31), ms(2024, 6, 1)), 62);
  });

  it('past vacation shows started message (no negative future)', () => {
    const past = calculateVacationCountdown(
      ms(2027, 1, 3, 12, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(past.isPast, true);
    assert.match(past.formattedResult, /already started/i);
  });

  it('zero span', () => {
    const zero = calculateVacationCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(zero.isZero, true);
    assert.equal(zero.totalSeconds, 0);
  });

  it('identities', () => {
    assert.equal(getTotalHours(ms(2027, 1, 1), ms(2027, 1, 2)), 24);
  });

  it('parse + validate + evaluate', () => {
    assert.ok(parseLocalDateTime('2027-01-01T10:00:00') != null);
    assert.equal(parseLocalDateTime('2027-02-30T10:00:00'), null);
    assert.equal(validateDateTimeRange('', '').ok, false);

    assert.equal(evaluateVacationCountdown(createBlankInput()).result, null);
    const empty = evaluateVacationCountdown(
      createEmptyInput(new Date(2027, 0, 1))
    );
    assert.ok(empty.errors.toIsoLocal);
    assert.equal(empty.result, null);

    const full = evaluateVacationCountdown({
      fromIsoLocal: '2027-01-01T10:00:00',
      toIsoLocal: '2027-01-03T12:30:00',
      fromFollowsNow: false,
    });
    assert.equal(full.result?.days, 2);
    assert.equal(full.result?.hours, 2);
    assert.equal(full.result?.minutes, 30);
  });

  it('WORKED_EXAMPLE', () => {
    const from = parseLocalDateTime(WORKED_EXAMPLE.inputs.fromIsoLocal);
    const to = parseLocalDateTime(WORKED_EXAMPLE.inputs.toIsoLocal);
    assert.ok(from != null && to != null);
    const r = calculateVacationCountdown(from!, to!);
    assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.ok(Math.abs(r.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6);
    assert.equal(r.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
  });
});

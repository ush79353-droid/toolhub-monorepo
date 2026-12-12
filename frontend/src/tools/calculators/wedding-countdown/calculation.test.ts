import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWeddingCountdown,
  getTotalDays,
  getTotalHours,
  parseLocalDateTime,
  validateDateTimeRange,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateWeddingCountdown } from './validation';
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

describe('wedding-countdown', () => {
  it('basic D/H/M/S breakdown', () => {
    const mixed = calculateWeddingCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 3, 12, 30, 0)
    );
    assert.equal(mixed.days, 2);
    assert.equal(mixed.hours, 2);
    assert.equal(mixed.minutes, 30);
    assert.equal(mixed.seconds, 0);
    assert.equal(mixed.totalHours, 50.5);
    assert.equal(mixed.isPast, false);
    assert.match(mixed.statusLabel, /wedding day/i);
  });

  it('New Year 2023 → Sep 5 2023 = 247 elapsed days', () => {
    const span = calculateWeddingCountdown(
      ms(2023, 1, 1, 0, 0, 0),
      ms(2023, 9, 5, 0, 0, 0)
    );
    assert.equal(span.days, 247);
    assert.equal(getTotalDays(ms(2023, 1, 1), ms(2023, 9, 5)), 247);
  });

  it('same-day boundaries and leap span', () => {
    const hour = calculateWeddingCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 11, 0, 15)
    );
    assert.equal(hour.hours, 1);
    assert.equal(hour.seconds, 15);

    const leap = calculateWeddingCountdown(
      ms(2024, 2, 28, 0, 0, 0),
      ms(2024, 3, 1, 0, 0, 0)
    );
    assert.equal(leap.days, 2);
  });

  it('past wedding shows passed message', () => {
    const past = calculateWeddingCountdown(
      ms(2027, 1, 3, 12, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(past.isPast, true);
    assert.match(past.formattedResult, /already passed/i);
  });

  it('zero span and identities', () => {
    const zero = calculateWeddingCountdown(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(zero.isZero, true);
    assert.equal(getTotalHours(ms(2027, 1, 1), ms(2027, 1, 2)), 24);
  });

  it('parse + validate + evaluate', () => {
    assert.ok(parseLocalDateTime('2027-01-01T10:00:00') != null);
    assert.equal(parseLocalDateTime('2027-02-30T10:00:00'), null);
    assert.equal(validateDateTimeRange('', '').ok, false);

    assert.equal(evaluateWeddingCountdown(createBlankInput()).result, null);
    const empty = evaluateWeddingCountdown(
      createEmptyInput(new Date(2027, 0, 1))
    );
    assert.ok(empty.errors.toIsoLocal);

    const full = evaluateWeddingCountdown({
      fromIsoLocal: '2023-01-01T00:00:00',
      toIsoLocal: '2023-09-05T00:00:00',
      fromFollowsNow: false,
    });
    assert.equal(full.result?.days, 247);
  });

  it('WORKED_EXAMPLE', () => {
    const from = parseLocalDateTime(WORKED_EXAMPLE.inputs.fromIsoLocal);
    const to = parseLocalDateTime(WORKED_EXAMPLE.inputs.toIsoLocal);
    assert.ok(from != null && to != null);
    const r = calculateWeddingCountdown(from!, to!);
    assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.ok(Math.abs(r.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6);
    assert.equal(r.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
  });
});

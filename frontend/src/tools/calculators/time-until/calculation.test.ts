import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTimeUntil,
  getTotalHours,
  getTotalSeconds,
  parseLocalDateTime,
  validateDateTimeRange,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateTimeUntil } from './validation';

/** Build local ms for a civil wall time (matches datetime-local parsing). */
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

describe('time-until', () => {
  it('basic differences (local wall clock)', () => {
    const day = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 2, 10, 0, 0)
    );
    assert.equal(day.days, 1);
    assert.equal(day.isPast, false);

    const mixed = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 3, 12, 30, 0)
    );
    assert.equal(mixed.days, 2);
    assert.equal(mixed.hours, 2);
    assert.equal(mixed.minutes, 30);
    assert.equal(mixed.seconds, 0);
    assert.equal(mixed.totalHours, 50.5);

    const hour = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 11, 0, 0)
    );
    assert.equal(hour.hours, 1);

    const half = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 30, 0)
    );
    assert.equal(half.minutes, 30);

    const zero = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(zero.isZero, true);
    assert.equal(zero.totalSeconds, 0);

    const sec = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 0, 30)
    );
    assert.equal(sec.seconds, 30);

    const mixedSec = calculateTimeUntil(
      ms(2027, 1, 1, 10, 0, 0),
      ms(2027, 1, 1, 10, 1, 15)
    );
    assert.equal(mixedSec.totalSeconds, 75);
  });

  it('identities and past handling', () => {
    assert.equal(
      getTotalSeconds(ms(2027, 1, 1, 0, 0, 0), ms(2027, 1, 2, 0, 0, 0)),
      86400
    );
    assert.equal(
      getTotalHours(ms(2027, 1, 1, 0, 0, 0), ms(2027, 1, 2, 0, 0, 0)),
      24
    );

    const past = calculateTimeUntil(
      ms(2027, 1, 3, 12, 0, 0),
      ms(2027, 1, 1, 10, 0, 0)
    );
    assert.equal(past.isPast, true);
    assert.match(past.formattedResult, /already passed/i);
    assert.equal(past.days, 2); // absolute span still computed
  });

  it('leap day span', () => {
    const leap = calculateTimeUntil(
      ms(2024, 2, 28, 0, 0, 0),
      ms(2024, 3, 1, 0, 0, 0)
    );
    assert.equal(leap.days, 2);
  });

  it('parse + validate + evaluate', () => {
    assert.ok(parseLocalDateTime('2027-01-01T10:00:00') != null);
    assert.equal(parseLocalDateTime('2027-02-30T10:00:00'), null);

    assert.equal(validateDateTimeRange('', '').ok, false);
    const ok = validateDateTimeRange(
      '2027-01-01T10:00:00',
      '2027-01-03T12:30:00'
    );
    assert.equal(ok.ok, true);

    assert.equal(evaluateTimeUntil(createBlankInput()).result, null);
    const empty = evaluateTimeUntil(createEmptyInput(new Date(2027, 0, 1)));
    assert.ok(empty.errors.toIsoLocal);
    assert.equal(empty.result, null);

    const full = evaluateTimeUntil({
      fromIsoLocal: '2027-01-01T10:00:00',
      toIsoLocal: '2027-01-03T12:30:00',
    });
    assert.equal(full.result?.days, 2);
    assert.equal(full.result?.hours, 2);
    assert.equal(full.result?.minutes, 30);
  });
});
